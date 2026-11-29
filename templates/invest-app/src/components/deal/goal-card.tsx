import { ContentCard } from "@/components/kit/content-card";
import { Stat } from "@/components/kit/stat";
import { ProgressBar } from "@/components/primitives";
import { days, mln, pct } from "@/lib/format";
import type { DealDetail } from "@/lib/types";

export function GoalCard({ deal }: { deal: DealDetail }) {
  const paid = deal.installments.filter((i) => i.paid_at).length;
  const total = deal.installments.length;
  const collecting = deal.status === "collecting";
  const value = collecting ? deal.collected_pct : total ? paid / total * 100 : 0;
  return (
    <ContentCard title={collecting ? "Сбор средств" : "Выплаты"} description={collecting ? `Собрано ${pct(deal.collected_pct, 0)}` : `${paid} из ${total}`}>
      <div className="space-y-4">
        <ProgressBar value={Number(value)} label={collecting ? "Собрано" : "Выплачено"} />
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Цель" value={mln(deal.investors_amount)} />
          <Stat label="Собрано" value={mln(deal.collected_amount)} />
          {collecting && <Stat label="Осталось" value={mln(Math.max(0, Number(deal.investors_amount) - Number(deal.collected_amount)))} />}
          <Stat label="Инвесторов" value={String(deal.investors_count)} />
          {deal.days_left !== null && <Stat label="До конца" value={days(deal.days_left)} />}
        </div>
      </div>
    </ContentCard>
  );
}
