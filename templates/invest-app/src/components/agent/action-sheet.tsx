"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { BadgeStatus } from "@/components/kit/badge-status";
import { Button } from "@/components/kit/tactile-button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { SwipeConfirm } from "@/components/viz/swipe-confirm";
import { api, ApiError } from "@/lib/api";
import { money } from "@/lib/format";
import type { AgentAction } from "@/lib/types";

const STATUS: Record<AgentAction["status"], string> = {
  pending: "Ожидает подтверждения",
  executed: "Выполнено",
  rejected: "Отклонено",
  failed: "Не выполнено",
};

export function AgentActionSheet({ action, open, onOpenChange, onDone }: {
  action: AgentAction;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDone: (action: AgentAction) => void;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(action);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const refreshOnClose = useRef(false);

  async function submit(kind: "execute" | "reject") {
    if (inFlight.current || current.status !== "pending") return;
    inFlight.current = true;
    setBusy(true);
    setError("");
    try {
      const updated = await api<AgentAction>(`/agent/actions/${current.id}/${kind}/`, { method: "POST" });
      setCurrent(updated);
      onDone(updated);
      if (kind === "execute") {
        refreshOnClose.current = true;
        toast.success("Действие выполнено");
      } else {
        onOpenChange(false);
        router.refresh();
      }
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось выполнить действие");
      try {
        const latest = await api<{ items: AgentAction[] }>("/agent/actions/");
        const updated = latest.items.find((item) => item.id === current.id);
        if (updated) {
          setCurrent(updated);
          onDone(updated);
        }
      } catch {
        // Keep the error message when the status could not be refreshed.
      }
      refreshOnClose.current = true;
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <Drawer open={open} onOpenChange={(nextOpen) => {
      if (!nextOpen && busy) return;
      onOpenChange(nextOpen);
      if (!nextOpen && refreshOnClose.current) router.refresh();
    }}>
      <DrawerContent className="mx-auto max-w-md">
        <div className="space-y-4 overflow-y-auto p-4 pb-8">
          <DrawerHeader className="p-0 text-left">
            <p className="text-sm text-muted-foreground">{current.source} предлагает</p>
            <DrawerTitle className="text-left text-2xl font-semibold">{current.title}</DrawerTitle>
            <DrawerDescription className="sr-only">Действие, предложенное ИИ-агентом</DrawerDescription>
          </DrawerHeader>
          {current.status === "executed" ? (
            <div className="space-y-2 rounded-xl bg-success-muted p-4">
              <p className="flex items-center gap-2 text-sm font-semibold"><Check className="size-4 text-success" />Выполнено</p>
              {current.result && <p className="text-sm">{current.result}</p>}
            </div>
          ) : (
            <>
              <p className="break-words text-2xl font-semibold tabular">{money(current.amount)}</p>
              {current.deal_id !== null && <Button asChild variant="secondary" size="sm"><Link href={`/deals/${current.deal_id}`}>{current.deal_title || "Сделка"}</Link></Button>}
              {current.reason && <p className="rounded-xl bg-muted p-4 text-sm">{current.reason}</p>}
              {current.status === "pending" ? (
                <>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Что произойдёт</p>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                      {(current.kind === "invest" ? [`Спишем ${money(current.amount)} со счёта`, `Вложим в ${current.deal_title || "сделку"}`] : ["Пополним счёт"]).map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  </div>
                  <SwipeConfirm label="Потяните, чтобы выполнить" onConfirm={() => submit("execute")} disabled={busy} />
                  <Button variant="ghost" className="w-full" disabled={busy} onClick={() => submit("reject")}>Отклонить</Button>
                </>
              ) : (
                <div className="space-y-2">
                  <BadgeStatus status={current.status} label={STATUS[current.status]} tones={{ executed: "success", rejected: "neutral", failed: "danger" }} />
                  {current.result && !error && <p className="text-sm text-muted-foreground">{current.result}</p>}
                </div>
              )}
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            </>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
