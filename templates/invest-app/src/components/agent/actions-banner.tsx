import { ActionsList } from "@/components/agent/actions-list";
import { ContentCard } from "@/components/kit/content-card";
import { plural } from "@/lib/format";
import type { AgentAction } from "@/lib/types";
import { useApi } from "@/lib/use-api";

export function AgentActionsBanner() {
  const { data: actions } = useApi<{ items: AgentAction[] }>("/agent/actions/?status=pending");
  if (!actions?.items.length) return null;
  const n = actions.items.length;
  return (
    <ContentCard title={`ИИ предлагает ${n} ${plural(n, ["действие", "действия", "действий"])}`} description="Выполнится только после вашего подтверждения.">
      <ActionsList actions={actions.items.slice(0, 2)} />
    </ContentCard>
  );
}
