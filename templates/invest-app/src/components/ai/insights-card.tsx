"use client";

import Link from "next/link";
import { ContentCard } from "@/components/kit/content-card";
import { BadgeStatus } from "@/components/kit/badge-status";
import { InsightsSkeleton } from "@/components/ai/ai-skeletons";
import { useApi } from "@/lib/use-api";
import type { AiInsight } from "@/lib/types";

const TONE_LABEL = { good: "Хорошо", info: "К сведению", warn: "Внимание" } as const;
const TONES = { good: "success", info: "info", warn: "warning" } as const;

export function InsightsCard() {
  const { data, status } = useApi<{ items: AiInsight[] }>("/ai/insights/", { auth: true, defer: true });
  if (status === "loading") return <InsightsSkeleton />;
  if (!data?.items.length) return null;
  return (
    <ContentCard title="Советы ИИ">
      <ul className="divide-y divide-border">
        {data.items.map((item) => (
          <li key={item.title} className="space-y-1 py-3 first:pt-0 last:pb-0">
            <BadgeStatus status={item.tone} label={TONE_LABEL[item.tone]} tones={TONES} />
            <p className="text-sm font-semibold">{item.title}</p>
            <p className="text-sm text-muted-foreground">{item.text}</p>
            {item.deal_id !== null && <Link href={`/deals/${item.deal_id}`} className="inline-block text-sm font-medium text-brand">Смотреть сделку</Link>}
          </li>
        ))}
      </ul>
    </ContentCard>
  );
}
