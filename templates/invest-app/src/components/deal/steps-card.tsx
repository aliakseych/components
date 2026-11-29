import { Check, Coins, Gavel, Wallet, Warehouse } from "lucide-react";
import { ContentCard } from "@/components/kit/content-card";
import type { DealDetail } from "@/lib/types";

const steps = [
  { label: "Вы вкладываете", icon: Wallet },
  { label: "Покупаем товар на бирже", icon: Gavel },
  { label: "Товар на складе", icon: Warehouse },
  { label: "Выплаты каждые 15 дней", icon: Coins },
];

export function StepsCard({ deal }: { deal: DealDetail }) {
  const current = deal.status === "completed" ? 4 : deal.status === "active" ? (deal.installments.some((i) => i.paid_at) ? 3 : 2) : 0;
  return (
    <ContentCard title="Как это работает">
      <ol>
        {steps.map(({ label, icon: Icon }, i) => (
          <li key={label} className="relative flex items-center gap-3 pb-4 last:pb-0" aria-current={i === current ? "step" : undefined}>
            {i < steps.length - 1 && <span className="absolute left-4 top-8 h-4 w-px bg-border" />}
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${i <= current ? "bg-brand text-brand-foreground" : "bg-muted text-muted-foreground"}`}>
              {i < current ? <Check className="size-4" /> : <Icon className="size-4" />}
            </span>
            <span className={i === current ? "text-sm font-semibold" : "text-sm text-muted-foreground"}>{label}</span>
          </li>
        ))}
      </ol>
    </ContentCard>
  );
}
