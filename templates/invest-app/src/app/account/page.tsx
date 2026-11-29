import Link from "next/link";
import { Suspense } from "react";
import { ArrowDownToLine, ArrowUpRight, Bot, Coins, History } from "lucide-react";
import { ActionsList } from "@/components/agent/actions-list";
import { ContentCard } from "@/components/kit/content-card";
import { EmptyState } from "@/components/kit/empty-state";
import { List } from "@/components/kit/list-row";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Stat } from "@/components/kit/stat";
import { Button } from "@/components/kit/tactile-button";
import { LogoutButton } from "@/components/logout-button";
import { Gate, Screen } from "@/components/screen";
import { TopupDrawer } from "@/components/topup-drawer";
import { dateShort, money } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import type { AgentAction, Investor, Operation } from "@/lib/types";

const KIND = { topup: ArrowDownToLine, invest: ArrowUpRight, payout: Coins };

export default function AccountPage() {
  useTitle("Счёт");
  return (
    <Screen>
      <Suspense><Account /></Suspense>
    </Screen>
  );
}

function Account() {
  const meState = useApi<Investor>("/me/");
  const me = meState.data;
  const opsState = useApi<{ items: Operation[] }>(me ? "/operations/" : null);
  const actionsState = useApi<{ items: AgentAction[] }>(me ? "/agent/actions/" : null);
  const status = meState.status === "error" || opsState.status === "error" ? "error" : meState.status === "ready" && (!me || (opsState.data && actionsState.status !== "loading")) ? "ready" : "loading";
  const ops = opsState.data?.items ?? [];
  const actions = actionsState.data?.items ?? [];
  const groups = new Map<string, { title: string; items: Operation[] }>();
  for (const op of ops) {
    const date = new Date(op.created_at);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const month = new Intl.DateTimeFormat("ru-RU", { month: "long", year: "numeric" }).format(date);
    const group = groups.get(key) ?? { title: month.charAt(0).toUpperCase() + month.slice(1), items: [] };
    group.items.push(op);
    groups.set(key, group);
  }
  return (
    <Gate status={status}>
      {!me ? (
        <>
          <PageHeader title="Счёт" description="Войдите, чтобы увидеть баланс и операции." action={<Button asChild><Link href="/login">Войти</Link></Button>} secondaryAction={<Button asChild variant="secondary"><Link href="/register">Создать аккаунт</Link></Button>} />
          <EmptyState icons={[History]} title="Операций пока нет" description="Пополнения, вложения и выплаты появятся после входа." />
        </>
      ) : (
        <>
          <PageHeader title="Счёт" description={`${me.name} · +${me.phone.replace(/^\+/, "")}`} action={<TopupDrawer />} />
          <Stat label="Свободно" value={money(me.balance)} />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Вложено" value={money(me.invested)} />
            <Stat label="Получено" value={money(me.income_received)} />
          </div>
          {actions.length > 0 && (
            <div id="agent-actions"><ContentCard title="Действия от ИИ"><ActionsList actions={actions} showStatus /></ContentCard></div>
          )}
          <List items={[{ id: "mcp", icon: Bot, title: "Подключить своего ИИ", meta: "MCP-ключ для Claude, Cursor и других", href: "/account/agents" }]} />
          <Section title="Операции">
            {ops.length ? (
              <div className="space-y-4">
                {Array.from(groups, ([key, group]) => (
                  <div key={key} className="space-y-1">
                    <h3 className="text-sm font-semibold text-muted-foreground">{group.title}</h3>
                    <List items={group.items.map((op) => ({
                      id: String(op.id),
                      icon: KIND[op.kind],
                      title: op.kind === "topup" ? "Пополнение" : op.deal_title || (op.kind === "invest" ? "Вложение" : "Выплата"),
                      meta: dateShort(op.created_at),
                      trailing: <span className={`font-semibold tabular ${op.kind === "invest" ? "" : "text-success"}`}>{op.kind === "invest" ? "−" : "+"}{money(Math.abs(Number(op.amount)))}</span>,
                    }))} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icons={[History]} title="Операций пока нет" description="Пополнения, вложения и выплаты появятся здесь." />
            )}
          </Section>
          <LogoutButton />
        </>
      )}
    </Gate>
  );
}
