"use client";

import { useScrollEdges } from "@/lib/motion";
import { useState, useSyncExternalStore } from "react";
import { Copy, KeyRound } from "lucide-react";
import { toast } from "sonner";
import { ContentCard } from "@/components/kit/content-card";
import { EmptyState } from "@/components/kit/empty-state";
import { FormField } from "@/components/kit/form-field";
import { List } from "@/components/kit/list-row";
import { Section } from "@/components/kit/section";
import { Button } from "@/components/kit/tactile-button";
import { Pills } from "@/components/primitives";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import { dateShort } from "@/lib/format";
import type { AgentToken } from "@/lib/types";
import { getConfig } from "@/template.config";

type Tab = "Claude" | "Claude Code" | "Cursor / VS Code" | "Другие";
const TABS: Tab[] = ["Claude", "Claude Code", "Cursor / VS Code", "Другие"];
const subscribe = () => () => {};
const getUrl = () => `${(getConfig().apiUrl || window.location.origin).replace(/\/$/, "")}/api/mcp/`;
const getServerUrl = () => "";

export function TokenManager({ initialTokens }: { initialTokens: AgentToken[] }) {
  const [tokens, setTokens] = useState(initialTokens);
  const tabsEdges = useScrollEdges();
  const [name, setName] = useState("Claude");
  const [created, setCreated] = useState<AgentToken | null>(null);
  const [tab, setTab] = useState<Tab>("Claude");
  const url = useSyncExternalStore(subscribe, getUrl, getServerUrl);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function create() {
    if (busy || !name.trim()) return;
    setBusy(true);
    setError("");
    try {
      const token = await api<AgentToken>("/agent/tokens/", { method: "POST", body: JSON.stringify({ name: name.trim() }) });
      setCreated(token);
      setTokens((previous) => [token, ...previous]);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось создать ключ");
    } finally {
      setBusy(false);
    }
  }

  async function revoke(id: number) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await api(`/agent/tokens/${id}/revoke/`, { method: "POST" });
      setTokens((previous) => previous.filter((token) => token.id !== id));
      setCreated((previous) => (previous?.id === id ? null : previous));
      toast.success("Ключ отозван");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось отозвать ключ");
    } finally {
      setBusy(false);
    }
  }

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Скопировано");
    } catch {
      toast.error("Не удалось скопировать");
    }
  }

  const secret = created?.token ?? "";
  const snippets: Record<Tab, string> = {
    Claude: `URL: ${url}\nAuthorization: Bearer ${secret}`,
    "Claude Code": `claude mcp add --transport http ${getConfig().brand.storageKey} ${url} --header "Authorization: Bearer ${secret}"`,
    "Cursor / VS Code": JSON.stringify({ mcpServers: { [getConfig().brand.storageKey]: { url, headers: { Authorization: `Bearer ${secret}` } } } }, null, 2),
    Другие: `URL: ${url}\nAuthorization: Bearer ${secret}`,
  };

  return (
    <div className="space-y-6">
      <ContentCard title="Новый ключ доступа">
        <div className="space-y-4">
          <FormField label="Название ключа" error={error || undefined}>
            <Input value={name} onChange={(event) => setName(event.target.value)} />
          </FormField>
          <Button className="w-full" disabled={busy || !name.trim()} onClick={create}>Создать ключ</Button>
        </div>
      </ContentCard>
      {created?.token && (
        <ContentCard title="Сохраните ключ" description="Он показывается только сейчас. Не передавайте его другим.">
          <div className="space-y-4">
            <div className="flex items-start gap-2 rounded-xl bg-muted p-3">
              <code className="min-w-0 flex-1 break-all text-xs">{created.token}</code>
              <Button size="icon-sm" variant="secondary" aria-label="Скопировать ключ" onClick={() => copy(created.token!)}><Copy /></Button>
            </div>
            <div ref={tabsEdges} className="edge-fade-x overflow-x-auto">
              <Pills label="Инструкция подключения" value={tab} onChange={(value) => setTab(value as Tab)} items={TABS.map((item) => ({ value: item, label: item }))} />
            </div>
            {tab === "Claude" && <p className="text-sm text-muted-foreground">Settings → Connectors → Add custom connector: укажите URL и заголовок.</p>}
            {tab === "Cursor / VS Code" && <p className="text-sm text-muted-foreground">Добавьте в mcp.json:</p>}
            <div className="rounded-xl bg-muted p-4">
              <pre className="overflow-x-auto whitespace-pre-wrap break-all text-xs">{snippets[tab]}</pre>
              <Button size="sm" variant="secondary" className="mt-3" onClick={() => copy(snippets[tab])}><Copy />Скопировать</Button>
            </div>
          </div>
        </ContentCard>
      )}
      <Section title="Ваши ключи">
        {tokens.length ? (
          <List items={tokens.map((token) => ({
            id: String(token.id),
            icon: KeyRound,
            title: token.name,
            meta: `Создан ${dateShort(token.created_at)} · ${token.last_used_at ? `использован ${dateShort(token.last_used_at)}` : "не использовался"}`,
            trailing: <Button size="sm" variant="secondary" disabled={busy} onClick={() => revoke(token.id)}>Отозвать</Button>,
          }))} />
        ) : (
          <EmptyState icons={[KeyRound]} title="Ключей пока нет" description="Создайте ключ, чтобы подключить своего ИИ." />
        )}
      </Section>
    </div>
  );
}
