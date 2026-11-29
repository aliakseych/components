import Link from "next/link";
import { CATEGORY_ICON } from "@/lib/format";
import { pct } from "@/lib/format";
import type { DealSummary } from "@/lib/types";

export function DealChip({ deal, onClick }: { deal: Pick<DealSummary, "id" | "category" | "ticker" | "title" | "investor_rate">; onClick?: () => void }) {
  const Icon = CATEGORY_ICON[deal.category];
  return (
    <Link href={`/deals/${deal.id}`} onClick={onClick} className="flex min-h-11 items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-sm">
      <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <span className="min-w-0 flex-1"><span className="block text-xs text-muted-foreground">{deal.ticker}</span><span className="block truncate font-medium">{deal.title}</span></span>
      <span className="font-semibold tabular text-success">{pct(deal.investor_rate, 2)}</span>
    </Link>
  );
}
