import { ContentCard } from "@/components/kit/content-card";
import { Stat } from "@/components/kit/stat";
import { PriceChart } from "@/components/price-chart";
import { ProgressBar } from "@/components/primitives";
import { money, pct } from "@/lib/format";
import type { DealDetail } from "@/lib/types";

export function Collateral({ deal }: { deal: DealDetail }) {
  const up = deal.price_change_pct >= 0;
  const threshold = Number(deal.loss_threshold_pct);
  const margin = threshold > 0 ? Math.max(0, Math.min(100, deal.margin_left_pct / threshold * 100)) : 0;
  return (
    <ContentCard title="Залог" description="Цена товара на бирже">
      <div className="space-y-4">
        <Stat label={`Цена за ${deal.unit}`} value={money(deal.current_price)} delta={`${up ? "+" : ""}${pct(deal.price_change_pct, 2)}`} trend={up ? "up" : "down"} />
        <PriceChart points={deal.price_history} thresholdPrice={Number(deal.exchange_price) * (1 - threshold / 100)} />
        <div className="space-y-2">
          <div className="flex justify-between gap-2 text-sm">
            <span>Запас до потерь</span>
            <span className="font-semibold tabular">{pct(deal.margin_left_pct, 1)} <span className="font-normal text-muted-foreground">из {pct(threshold, 1)}</span></span>
          </div>
          <ProgressBar value={margin} label="Запас до потерь" />
        </div>
      </div>
    </ContentCard>
  );
}
