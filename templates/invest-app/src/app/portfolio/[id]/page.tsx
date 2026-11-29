import Link from "next/link";
import { Figures } from "@/components/figures";
import { redirect, useParams } from "next/navigation";
import { Suspense } from "react";
import { DealAiCard } from "@/components/ai/deal-ai-card";
import { AskAiButton } from "@/components/ai/ask-ai-button";
import { Collateral } from "@/components/collateral";
import { ContentCard } from "@/components/kit/content-card";
import { PageHeader } from "@/components/kit/page-header";
import { Button } from "@/components/kit/tactile-button";
import { ProgressBar } from "@/components/primitives";
import { ScheduleTable } from "@/components/schedule-table";
import { BackLink, Gate, Screen } from "@/components/screen";
import { CATEGORY_ICON, dateLong, money, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import type { DealDetail } from "@/lib/types";

export default function PortfolioPage() {
  return (
    <Screen>
      <BackLink fallback="/" />
      <Suspense><Position /></Suspense>
    </Screen>
  );
}

function Position() {
  const { id } = useParams<{ id: string }>();
  const { data: deal, status } = useApi<DealDetail>(`/deals/${id}/`, { auth: true });
  useTitle(deal?.title);
  if (deal && !deal.my_investment) redirect(`/deals/${id}`);
  const my = deal?.my_investment;
  const expected = my ? Number(my.expected_total) : 0;
  const received = my ? Number(my.received_total) : 0;
  return (
    <Gate status={status} variant="card">
      {deal && my && (
        <>
          <PageHeader
            title={deal.title}
            icon={CATEGORY_ICON[deal.category]}
            variant="icon"
            description="Ваше вложение"
            action={<Button asChild variant="secondary"><Link href={`/deals/${deal.id}`}>О сделке</Link></Button>}
            secondaryAction={<AskAiButton question="Когда и сколько я получу?" deal_id={deal.id} title={deal.title} block="Выплаты" />}
          />
          <Figures items={[{ label: "Вложено", value: money(my.amount) }, { label: "Получено", value: money(my.received_total) }, { label: "Вернётся", value: money(my.expected_total) }]} />
          <div className="space-y-2">
            <ProgressBar value={expected > 0 ? received / expected * 100 : 0} label="Получено от ожидаемого" />
            <p className="text-sm text-muted-foreground">Получено {pct(expected > 0 ? received / expected * 100 : 0, 0)}, доход {money(Number(my.income_received) + Number(my.income_expected))}</p>
          </div>
          <Suspense><DealAiCard id={deal.id} authenticated /></Suspense>
          <ContentCard title="Выплаты">
            <ScheduleTable rows={my.schedule.map((r) => ({ label: r.due_date ? dateLong(r.due_date) : `День ${r.day}`, sub: `+${money(r.income)}`, amount: r.amount, paid_at: r.paid_at }))} />
          </ContentCard>
          <Collateral deal={deal} />
        </>
      )}
    </Gate>
  );
}
