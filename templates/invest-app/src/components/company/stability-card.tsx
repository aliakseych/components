import { Check, X } from "lucide-react";
import { BadgeStatus } from "@/components/kit/badge-status";
import { ContentCard } from "@/components/kit/content-card";
import { ProgressBar } from "@/components/primitives";
import type { Company } from "@/lib/types";

const LEVEL = {
  good: { label: "Стабильная", tone: "success" },
  ok: { label: "Средне", tone: "warning" },
  risk: { label: "Рискованная", tone: "danger" },
} as const;

export function StabilityCard({ company }: { company: Company }) {
  const { stability } = company;
  const level = LEVEL[stability.level];
  return (
    <ContentCard title="Стабильность компании" description={`Оценка ${stability.score} из 100`}>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <BadgeStatus status={level.tone} label={level.label} />
          <ProgressBar className="flex-1" value={stability.score} label="Оценка стабильности" />
        </div>
        <ul className="space-y-3">
          {stability.factors.map((factor, i) => {
            const Icon = factor.ok ? Check : X;
            return (
              <li key={`${factor.label}-${i}`} className="flex gap-3">
                <Icon className={`mt-0.5 size-4 shrink-0 ${factor.ok ? "text-success" : "text-destructive"}`} aria-hidden />
                <div><p className="text-sm font-medium">{factor.label}</p><p className="text-sm text-muted-foreground">{factor.text}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </ContentCard>
  );
}
