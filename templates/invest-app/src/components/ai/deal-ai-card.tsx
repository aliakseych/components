"use client";

import { ContentCard } from "@/components/kit/content-card";
import { BadgeStatus } from "@/components/kit/badge-status";
import { DealAiSkeleton } from "@/components/ai/ai-skeletons";
import { useApi } from "@/lib/use-api";
import type { DealAi } from "@/lib/types";

const FIT = { good: "Подходит вам", ok: "Можно", poor: "Не под ваш профиль" } as const;
const FIT_TONE = { good: "success", ok: "warning", poor: "danger" } as const;

export function DealAiCard({ id, authenticated = false }: { id: number; authenticated?: boolean }) {
  const { data, status } = useApi<DealAi>(`/ai/deal/${id}/`, { defer: true });
  if (status === "loading") return <DealAiSkeleton />;
  if (!data) return null;
  return (
    <ContentCard title="Мнение ИИ" description={data.summary}>
      <div className="space-y-4">
        {authenticated || data.fit ? data.fit && (
          <div className="space-y-1">
            <BadgeStatus status={data.fit} label={FIT[data.fit]} tones={FIT_TONE} />
            {data.fit_text && <p className="text-sm text-muted-foreground">{data.fit_text}</p>}
          </div>
        ) : null}
        {data.pros.length > 0 && <div><p className="text-sm font-semibold">Плюсы</p><ul className="list-disc space-y-1 pl-5 text-sm">{data.pros.map((p) => <li key={p}>{p}</li>)}</ul></div>}
        {data.risks.length > 0 && <div><p className="text-sm font-semibold">Риски</p><ul className="list-disc space-y-1 pl-5 text-sm">{data.risks.map((p) => <li key={p}>{p}</li>)}</ul></div>}
      </div>
    </ContentCard>
  );
}
