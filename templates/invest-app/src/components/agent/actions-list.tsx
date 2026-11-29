"use client";

import { useState } from "react";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { AgentActionSheet } from "@/components/agent/action-sheet";
import { BadgeStatus } from "@/components/kit/badge-status";
import { Button } from "@/components/kit/tactile-button";
import { money } from "@/lib/format";
import type { AgentAction } from "@/lib/types";

const STATUS: Record<AgentAction["status"], string> = {
  pending: "Ожидает",
  executed: "Выполнено",
  rejected: "Отклонено",
  failed: "Не выполнено",
};
const TONES = { pending: "warning", executed: "success", rejected: "neutral", failed: "danger" } as const;

export function ActionsList({ actions, showStatus = false }: { actions: AgentAction[]; showStatus?: boolean }) {
  const [selected, setSelected] = useState<AgentAction | null>(null);
  const [updates, setUpdates] = useState<Record<number, AgentAction>>({});
  const rows = actions.map((action) => updates[action.id] ?? action).sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending"));

  return (
    <>
      <ul className="stagger divide-y divide-border">
        {rows.map((action) => {
          const Icon = action.kind === "invest" ? ArrowUpRight : ArrowDownToLine;
          return (
            <li key={action.id} className="space-y-3 py-4 first:pt-0 last:pb-0">
              <div className="flex min-w-0 items-start gap-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{action.title}</p>
                  <p className="text-sm text-muted-foreground">{action.source}</p>
                </div>
                <p className="max-w-[45%] break-words text-right text-sm font-semibold tabular">{money(action.amount)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 pl-7">
                {showStatus && <BadgeStatus status={action.status} label={STATUS[action.status]} tones={TONES} />}
                <Button size="sm" variant={action.status === "pending" ? "brand" : "secondary"} onClick={() => setSelected(action)}>Открыть</Button>
              </div>
            </li>
          );
        })}
      </ul>
      {selected && <AgentActionSheet key={selected.id} action={selected} open onOpenChange={(open) => { if (!open) setSelected(null); }} onDone={(action) => setUpdates((previous) => ({ ...previous, [action.id]: action }))} />}
    </>
  );
}
