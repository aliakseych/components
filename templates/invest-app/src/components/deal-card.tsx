import Link from "next/link";
import { BadgeStatus } from "@/components/kit/badge-status";
import { ContentCard } from "@/components/kit/content-card";
import { CategoryTile, ProgressBar } from "@/components/primitives";
import { STATUS_LABEL, STATUS_TONE, dateShort, days, mln, pct } from "@/lib/format";
import type { DealSummary } from "@/lib/types";

export function DealCard({ deal }: { deal: DealSummary }) {
  const paid = deal.status === "completed" ? 4 : deal.started_at && deal.next_due
    ? Math.min(3, Math.max(0, Math.round((Date.parse(deal.next_due) - Date.parse(deal.started_at)) / 86400000 / 15) - 1))
    : null;
  return (
    <Link href={`/deals/${deal.id}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ContentCard interactive>
        <div className="flex items-start gap-3">
          <CategoryTile category={deal.category} />
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 text-sm font-semibold">{deal.title}</h3>
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{deal.ticker} · {deal.business.region}</p>
          </div>
          <span className="whitespace-nowrap text-sm font-semibold tabular text-success">{pct(deal.investor_rate, 2)}</span>
        </div>
        <div className="mt-3 space-y-2">
          {deal.status === "collecting" ? (
            <>
              <ProgressBar value={deal.collected_pct} label="Собрано" />
              <div className="flex justify-between gap-2 text-sm text-muted-foreground">
                <span>Собрано {mln(deal.collected_amount)} из {mln(deal.investors_amount)}</span>
                {deal.days_left !== null && <span className="shrink-0">{days(deal.days_left)}</span>}
              </div>
            </>
          ) : paid !== null && (
            <>
              <ProgressBar value={paid * 25} label="Выплаты" />
              <p className="text-sm text-muted-foreground">Выплаты {paid} из 4{deal.status === "active" && deal.next_due ? ` · следующая ${dateShort(deal.next_due)}` : ""}</p>
            </>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <BadgeStatus status={deal.status} label={STATUS_LABEL[deal.status]} tones={STATUS_TONE} />
            {deal.business.halal === false && <BadgeStatus status="warning" label="Не халяль" />}
            {deal.my_investment && <BadgeStatus status="success" label={`Вы вложили ${mln(deal.my_investment)}`} />}
          </div>
        </div>
      </ContentCard>
    </Link>
  );
}
