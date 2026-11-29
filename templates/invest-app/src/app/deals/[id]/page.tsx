import Link from "next/link";
import { Figures } from "@/components/figures";
import { Suspense } from "react";
import { AskAiButton } from "@/components/ai/ask-ai-button";
import { DealAiCard } from "@/components/ai/deal-ai-card";
import { Collateral } from "@/components/collateral";
import { BusinessCard } from "@/components/deal/business-card";
import { Calculator } from "@/components/deal/calculator";
import { GoalCard } from "@/components/deal/goal-card";
import { ItemsCard } from "@/components/deal/items-card";
import { StepsCard } from "@/components/deal/steps-card";
import { InvestDrawer } from "@/components/invest-drawer";
import { BadgeStatus } from "@/components/kit/badge-status";
import { List } from "@/components/kit/list-row";
import { PageHeader } from "@/components/kit/page-header";
import { Button } from "@/components/kit/tactile-button";
import { PoolBar } from "@/components/pool-bar";
import { BackLink, Gate, Screen } from "@/components/screen";
import { STATUS_LABEL, STATUS_TONE, mln, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import { useParams } from "next/navigation";
import type { DealDetail, Investor } from "@/lib/types";

export default function DealPage() {
  return (
    <Screen>
      <BackLink fallback="/deals" />
      <Suspense>
        <Deal />
      </Suspense>
    </Screen>
  );
}

function Deal() {
  const { id } = useParams<{ id: string }>();
  const dealState = useApi<DealDetail>(`/deals/${id}/`);
  const meState = useApi<Investor>("/me/");
  const deal = dealState.data;
  const me = meState.data;
  useTitle(deal?.title ?? "Сделка");
  const status = dealState.status === "error" || meState.status === "error" ? "error" : dealState.status === "ready" && meState.status === "ready" ? "ready" : "loading";
  return (
    <Gate status={status} variant="card">
      {deal && (
        <>
          <PageHeader
            title={deal.title}
            description={`${deal.ticker} · ${deal.business.name}`}
            action={deal.status === "collecting" ? (me ? <InvestDrawer deal={deal} balance={me.balance} /> : <Button asChild><Link href={`/login?next=/deals/${deal.id}`}>Войти и вложить</Link></Button>) : undefined}
            secondaryAction={<AskAiButton question="Объясни сделку просто" deal_id={deal.id} title={deal.title} block="Сделка" />}
            aside={<BadgeStatus status={deal.status} label={STATUS_LABEL[deal.status]} tones={STATUS_TONE} />}
          />
          {deal.my_investment && (
            <List items={[{ id: "mine", title: "Ваше вложение", meta: "Выплаты и график", trailing: <span className="font-semibold tabular">{mln(deal.my_investment.amount)}</span>, href: `/portfolio/${deal.id}` }]} />
          )}
          <Figures items={[{ label: "Годовых", value: pct(deal.investor_rate, 2) }, { label: "Срок", value: `${deal.term_days} дн.` }, { label: "Минимум", value: mln(deal.min_investment) }]} />
          <GoalCard deal={deal} />
          <Suspense><DealAiCard id={deal.id} /></Suspense>
          <Calculator deal={deal} />
          <ItemsCard deal={deal} />
          <PoolBar down_payment={deal.down_payment} down_payment_pct={deal.down_payment_pct} investors_amount={deal.investors_amount} bank_amount={deal.bank_amount} />
          <StepsCard deal={deal} />
          <BusinessCard deal={deal} />
          <Collateral deal={deal} />
        </>
      )}
    </Gate>
  );
}
