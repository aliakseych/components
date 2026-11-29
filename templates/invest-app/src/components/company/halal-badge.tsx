import { BadgeStatus } from "@/components/kit/badge-status";

export function HalalBadge({ halal, note }: { halal: boolean; note?: string }) {
  return (
    <div>
      <BadgeStatus status={halal ? "success" : "warning"} label={halal ? "Халяль" : "Не халяль"} />
      {!halal && note && <p className="mt-1 text-sm text-muted-foreground">{note}</p>}
    </div>
  );
}
