import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type LoadingStateProps = {
  /** Match the layout that will replace it. */
  variant?: "list" | "card";
  /** Number of rows or cards. */
  count?: number;
  className?: string;
};

export function LoadingState({ variant = "list", count = 3, className }: LoadingStateProps) {
  const items = Array.from({ length: count }, (_, i) => i);
  if (variant === "card") {
    return (
      <div role="status" aria-label="Loading" className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {items.map((i) => (
          <div key={i} className="space-y-3 rounded-xl border bg-card p-5 shadow-sm">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <ul role="status" aria-label="Loading" className={cn("divide-y overflow-hidden rounded-xl border bg-card shadow-sm", className)}>
      {items.map((i) => (
        <li key={i} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-4" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-5 w-14" />
        </li>
      ))}
    </ul>
  );
}
