import { Suspense } from "react";
import { Figures } from "@/components/figures";
import { Inbox } from "lucide-react";
import { AskAiButton } from "@/components/ai/ask-ai-button";
import { FoundersCard } from "@/components/company/founders-card";
import { HalalBadge } from "@/components/company/halal-badge";
import { CopyInn, RequisitesCard } from "@/components/company/requisites-card";
import { StabilityCard } from "@/components/company/stability-card";
import { DealCard } from "@/components/deal-card";
import { EmptyState } from "@/components/kit/empty-state";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Rating } from "@/components/primitives";
import { BackLink, Gate, Screen } from "@/components/screen";
import { mln, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import { useParams } from "next/navigation";
import type { CompanyPage } from "@/lib/types";

export default function CompanyRoute() {
  return (
    <Screen>
      <BackLink fallback="/deals" />
      <Suspense>
        <CompanyContent />
      </Suspense>
    </Screen>
  );
}

function CompanyContent() {
  const { id } = useParams<{ id: string }>();
  const { data: company, status } = useApi<CompanyPage>(`/companies/${id}/`);
  useTitle(company?.name);
  return (
    <Gate status={status} variant="card">
      {company && (
        <>
          <PageHeader
            title={company.name}
            description={`${company.kind} · ${company.region}`}
            aside={<Rating rating={company.rating} />}
            secondaryAction={<AskAiButton company_id={company.id} title={company.name} block="Компания" question="Стоит ли доверять этой компании?" />}
          />
          <div className="flex flex-wrap items-center gap-3">
            <HalalBadge halal={company.halal} note={company.halal_note} />
            <CopyInn inn={company.inn} />
          </div>
          <Figures items={[{ label: "Сделок", value: company.totals.deals.toLocaleString("ru-RU") }, { label: "Привлечено", value: mln(company.totals.raised) }, { label: "В срок", value: pct(company.totals.paid_on_time_pct) }]} />
          <StabilityCard company={company} />
          <FoundersCard founders={company.founders} />
          <RequisitesCard company={company} />
          <Section title="Сделки компании">
            {company.deals.length ? (
              <div className="space-y-3">{company.deals.map((deal) => <DealCard key={deal.id} deal={deal} />)}</div>
            ) : (
              <EmptyState icons={[Inbox]} title="Пока нет сделок" description="Сделки компании появятся здесь." />
            )}
          </Section>
        </>
      )}
    </Gate>
  );
}
