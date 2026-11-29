import { ContentCard } from "@/components/kit/content-card";
import { Skeleton } from "@/components/ui/skeleton";

// Loading placeholders shaped like the finished AI blocks.
function Lines({ widths }: { widths: string[] }) {
  return <div className="space-y-2">{widths.map((w, i) => <Skeleton key={i} className="h-4 rounded-sm" style={{ width: w }} />)}</div>;
}

export function InsightsSkeleton() {
  return (
    <ContentCard title="Советы ИИ">
      <div aria-busy className="space-y-4">
        {[0, 1, 2].map((i) => <div key={i} className="space-y-2"><Skeleton className="h-4 w-1/2 rounded-sm" /><Lines widths={["100%", "80%"]} /></div>)}
      </div>
    </ContentCard>
  );
}

export function DealAiSkeleton() {
  return (
    <ContentCard title="Мнение ИИ">
      <div aria-busy className="space-y-4">
        <Lines widths={["100%", "95%", "70%"]} />
        <Skeleton className="h-16 rounded-xl" />
      </div>
    </ContentCard>
  );
}

/** Assistant answer in progress: shimmering lines, optionally a chart placeholder. */
export function AnswerSkeleton({ chart = true }: { chart?: boolean }) {
  return (
    <div aria-busy aria-label="ИИ печатает ответ" className="rise space-y-2">
      <div className="space-y-3 rounded-xl bg-card px-4 py-3"><Lines widths={["92%", "100%", "64%"]} /></div>
      {chart && <div className="rounded-xl bg-card p-4"><Skeleton className="mb-3 h-4 w-1/3 rounded-sm" /><div className="flex h-40 items-end gap-2">{[45, 70, 55, 90, 65].map((h, i) => <Skeleton key={i} className="flex-1 rounded-t-sm rounded-b-none" style={{ height: `${h}%` }} />)}</div></div>}
    </div>
  );
}
