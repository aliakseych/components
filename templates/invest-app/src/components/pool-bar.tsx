import { Landmark, Store, Users } from "lucide-react";
import { ContentCard } from "@/components/kit/content-card";
import { List } from "@/components/kit/list-row";
import { mln, pct } from "@/lib/format";

export function PoolBar({ down_payment, down_payment_pct, investors_amount, bank_amount }: {
  down_payment: string;
  down_payment_pct: string;
  investors_amount: string;
  bank_amount: string;
}) {
  return (
    <ContentCard title="Кто вносит">
      <List items={[
        { id: "business", icon: Store, title: "Бизнес", meta: `Взнос ${pct(down_payment_pct, 0)}`, trailing: <span className="font-semibold tabular">{mln(down_payment)}</span> },
        { id: "investors", icon: Users, title: "Инвесторы", trailing: <span className="font-semibold tabular">{mln(investors_amount)}</span> },
        { id: "bank", icon: Landmark, title: "Банк", trailing: <span className="font-semibold tabular">{mln(bank_amount)}</span> },
      ]} />
    </ContentCard>
  );
}
