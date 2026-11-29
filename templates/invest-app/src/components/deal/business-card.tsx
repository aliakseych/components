import { BadgeCheck } from "lucide-react";
import { HalalBadge } from "@/components/company/halal-badge";
import { ContentCard } from "@/components/kit/content-card";
import { List } from "@/components/kit/list-row";
import { Stat } from "@/components/kit/stat";
import { Rating } from "@/components/primitives";
import { pct } from "@/lib/format";
import type { DealDetail } from "@/lib/types";

export function BusinessCard({ deal }: { deal: DealDetail }) {
  const b = deal.business;
  return (
    <ContentCard title="Покупатель товара">
      <div className="space-y-4">
        <List items={[{ id: String(b.id), title: b.name, meta: `${b.kind} · ${b.region}`, href: `/companies/${b.id}`, trailing: <Rating rating={b.rating} /> }]} />
        <div className="flex flex-wrap items-center gap-3">
          <HalalBadge halal={b.halal} />
          <span className="text-sm text-muted-foreground">ИНН {b.inn}</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Stat label="Платит в срок" value={pct(b.uzex_paid_pct, 0)} />
          <Stat label="Сделок на бирже" value={b.uzex_deals.toLocaleString("ru-RU")} />
          <Stat label="На бирже с" value={String(b.uzex_since)} />
        </div>
        {deal.agent_checks.length > 0 && (
          <ul className="space-y-3">
            {deal.agent_checks.slice(0, 4).map((check, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <BadgeCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </ContentCard>
  );
}
