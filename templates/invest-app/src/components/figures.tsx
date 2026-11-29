import { ContentCard } from "@/components/kit/content-card";

/** Compact key figures: one card, label left, value right. */
export function Figures({ title, items }: { title?: string; items: { label: string; value: string }[] }) {
  return (
    <ContentCard title={title} className="p-4">
      <dl className="divide-y divide-border">
        {items.map(({ label, value }) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2 first:pt-0 last:pb-0">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-sm font-semibold tabular">{value}</dd>
          </div>
        ))}
      </dl>
    </ContentCard>
  );
}
