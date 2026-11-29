import { Package } from "lucide-react";
import { ContentCard } from "@/components/kit/content-card";
import { List } from "@/components/kit/list-row";
import { mln, money, plural, qty } from "@/lib/format";
import type { DealDetail } from "@/lib/types";

export function ItemsCard({ deal }: { deal: DealDetail }) {
  if (!deal.items.length) return null;
  const warehouses = new Set(deal.items.map((item) => item.warehouse));
  return (
    <ContentCard title="Что покупаем" description={warehouses.size > 1 ? `${warehouses.size} ${plural(warehouses.size, ["склад", "склада", "складов"])}` : `Склад: ${deal.items[0].warehouse}`}>
      <div className="space-y-4">
        <List items={deal.items.map((item, i) => ({
          id: `${item.commodity}-${i}`,
          icon: Package,
          title: item.commodity,
          meta: `${qty(item.quantity, item.unit)} × ${money(item.price)}`,
          trailing: <span className="font-semibold tabular">{mln(item.amount)}</span>,
        }))} />
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted-foreground">Итого</span>
          <span className="text-xl font-semibold tabular">{mln(deal.goods_amount)}</span>
        </div>
      </div>
    </ContentCard>
  );
}
