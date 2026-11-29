import type { ReactNode } from "react";
import { Button } from "@/components/kit/tactile-button";
import { CATEGORY_ICON, CATEGORY_TONE } from "@/lib/format";
import type { DealCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProgressBar({ value, className, label }: { value: number; className?: string; label?: string }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(width)} aria-valuemin={0} aria-valuemax={100} className={cn("h-2 overflow-hidden rounded-full bg-muted", className)}>
      <div className="h-full rounded-full bg-brand" style={{ width: `${width}%` }} />
    </div>
  );
}

export function CategoryTile({ category, className }: { category: DealCategory; className?: string }) {
  const Icon = CATEGORY_ICON[category];
  const tone = CATEGORY_TONE[category];
  return (
    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-sm", tone.bg, tone.fg, className)}>
      <Icon className="size-5" />
    </span>
  );
}

export function Rating({ rating }: { rating: string }) {
  return <span title="Рейтинг" className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm bg-muted px-1.5 text-sm font-semibold">{rating}</span>;
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground", className)}>{children}</span>;
}

/** Segmented choice: one active option, all as buttons. */
export function Pills<T extends string>({ items, value, onChange, label }: { items: { value: T; label: string }[]; value: T; onChange: (value: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Button key={item.value} size="sm" variant={item.value === value ? "brand" : "secondary"} aria-pressed={item.value === value} onClick={() => onChange(item.value)}>
          {item.label}
        </Button>
      ))}
    </div>
  );
}
