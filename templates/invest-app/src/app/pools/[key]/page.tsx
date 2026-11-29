import { Suspense } from "react";
import { Inbox } from "lucide-react";
import { notFound, useParams } from "next/navigation";
import { AskAiButton } from "@/components/ai/ask-ai-button";
import { DealCard } from "@/components/deal-card";
import { EmptyState } from "@/components/kit/empty-state";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Stat } from "@/components/kit/stat";
import { ProgressBar } from "@/components/primitives";
import { BackLink, Gate, Screen } from "@/components/screen";
import { CATEGORY_ICON, mln, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import type { DealSummary, Pool } from "@/lib/types";

export default function PoolPage() {
  return (
    <Screen>
      <BackLink fallback="/" />
      <Suspense>
        <PoolContent />
      </Suspense>
    </Screen>
  );
}

function PoolContent() {
  const { key } = useParams<{ key: string }>();
  const poolsState = useApi<{ items: Pool[] }>("/pools/");
  const pool = poolsState.data?.items.find((item) => item.key === key);
  const dealsState = useApi<{ items: DealSummary[] }>(pool ? `/deals/?category=${encodeURIComponent(key)}` : null);
  useTitle(pool?.title ?? "Пул");
  if (poolsState.data && !pool) notFound();
  const deals = dealsState.data?.items;
  const status = poolsState.status === "error" || dealsState.status === "error" ? "error" : pool && deals ? "ready" : "loading";
  const progress = pool && Number(pool.target_total) > 0 ? Number(pool.collected_total) / Number(pool.target_total) * 100 : 0;
  return (
    <Gate status={status}>
      {pool && deals && (
        <>
          <PageHeader
            title={pool.title}
            description={pool.subtitle}
            icon={CATEGORY_ICON[pool.key]}
            variant="icon"
            secondaryAction={<AskAiButton question={`Стоит ли вкладывать в ${pool.title}?`} pool={pool.key} title={pool.title} block="Пул" />}
          />
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Доходность" value={`до ${pct(pool.rate_max, 2)}`} />
            <Stat label="Сделок" value={String(pool.deals_count)} />
          </div>
          <div className="space-y-2">
            <ProgressBar value={progress} label="Собрано в пуле" />
            <p className="text-sm text-muted-foreground">Собрано {mln(pool.collected_total)} из {mln(pool.target_total)}</p>
          </div>
          <Section title="Сделки">
            {deals.length ? (
              <div className="stagger space-y-3">{deals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</div>
            ) : (
              <EmptyState icons={[Inbox]} title="Пока нет сделок" description="Новые сделки пула появятся здесь." />
            )}
          </Section>
        </>
      )}
    </Gate>
  );
}
