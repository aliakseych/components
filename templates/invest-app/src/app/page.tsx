import Link from "next/link";
import { Figures } from "@/components/figures";
import { Suspense } from "react";
import { CalendarDays, Wallet } from "lucide-react";
import { AgentActionsBanner } from "@/components/agent/actions-banner";
import { InsightsCard } from "@/components/ai/insights-card";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { EmptyState } from "@/components/kit/empty-state";
import { List } from "@/components/kit/list-row";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Stat } from "@/components/kit/stat";
import { Gate, Screen, useScreenStatus } from "@/components/screen";
import { TopupDrawer } from "@/components/topup-drawer";
import { CATEGORY_ICON, dateShort, mln, money, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import type { DealSummary, Investor, Pool, PortfolioItem, Stats } from "@/lib/types";

export default function HomePage() {
  useTitle(null);
  return (
    <Screen>
      <Suspense>
        <Home />
      </Suspense>
    </Screen>
  );
}

function Home() {
  const meState = useApi<Investor>("/me/");
  const me = meState.data;
  const ready = meState.status === "ready";
  const portfolio = useApi<{ items: PortfolioItem[] }>(ready && me ? "/portfolio/" : null);
  const stats = useApi<Stats>(ready && !me ? "/stats/" : null).data;
  const deals = useApi<{ items: DealSummary[] }>("/deals/");
  const pools = useApi<{ items: Pool[] }>("/pools/");
  const status = useScreenStatus(meState.status === "error" || deals.status === "error" || pools.status === "error" ? "error" : ready && deals.data && pools.data ? "ready" : "loading");
  const collecting = (deals.data?.items ?? []).filter((deal) => deal.status === "collecting").sort((a, b) => b.collected_pct - a.collected_pct).slice(0, 5);
  const maxRate = Math.max(0, ...(pools.data?.items ?? []).map((pool) => Number(pool.rate_max)));

  return (
    <Gate status={status}>
      {me ? (
        <>
          <PageHeader
            title={`Здравствуйте, ${me.name.trim().split(" ")[0]}`}
            description="Ваш счёт и вложения"
            action={Number(me.balance) > 0 ? <Button asChild><Link href="/deals">Выбрать сделку</Link></Button> : <TopupDrawer />}
          />
          <Figures items={[{ label: "Свободно", value: mln(me.balance) }, { label: "Вложено", value: mln(me.invested) }, { label: "Ждёте", value: mln(me.income_expected) }]} />
          {me.next_payout?.due_date && (
            <ContentCard title="Ближайшая выплата" description={me.next_payout.deal_title}>
              <Link href={`/portfolio/${me.next_payout.deal_id}`} className="flex items-center gap-3">
                <CalendarDays className="size-4 text-muted-foreground" aria-hidden />
                <span className="text-sm font-medium tabular">{dateShort(me.next_payout.due_date)}</span>
                <span className="ml-auto text-sm font-semibold tabular text-success">+{money(me.next_payout.amount)}</span>
              </Link>
            </ContentCard>
          )}
          <Suspense><AgentActionsBanner /></Suspense>
          {me.profile.onboarded ? (
            <Suspense><InsightsCard /></Suspense>
          ) : (
            <List items={[{ id: "onboarding", title: "Настроить стратегию", meta: "Ответьте на 5 вопросов, ИИ подберёт сделки", href: "/onboarding" }]} />
          )}
          <Section title="Мои вложения">
            {portfolio.data?.items.length ? (
              <List items={portfolio.data.items.map((item) => ({
                id: String(item.id),
                icon: CATEGORY_ICON[item.category],
                title: item.title,
                meta: `Получено ${pct(Number(item.expected_total) > 0 ? Number(item.received_total) / Number(item.expected_total) * 100 : 0, 0)}`,
                trailing: <span className="font-semibold tabular">{mln(item.amount)}</span>,
                href: `/portfolio/${item.id}`,
              }))} />
            ) : (
              <EmptyState icons={[Wallet]} title="Пока нет вложений" description="Здесь появятся сделки, в которые вы вложите деньги." />
            )}
          </Section>
        </>
      ) : (
        <>
          <PageHeader
            title="Вложите в товар"
            description={`Доходность до ${pct(maxRate)} годовых`}
            action={<Button asChild><Link href="/login">Войти</Link></Button>}
            secondaryAction={<Button asChild variant="secondary"><Link href="/register">Создать аккаунт</Link></Button>}
          />
          {stats && <Stat label="Выплат в срок" value={pct(stats.on_time_pct)} />}
        </>
      )}
      <Section title="Куда вложить">
        <List items={(pools.data?.items ?? []).map((pool) => ({
          id: pool.key,
          icon: CATEGORY_ICON[pool.key],
          title: pool.title,
          meta: `${pool.collecting_count} в сборе · ${pool.subtitle}`,
          trailing: <span className="font-semibold tabular text-success">до {pct(pool.rate_max, 2)}</span>,
          href: `/pools/${pool.key}`,
        }))} />
      </Section>
      {collecting.length > 0 && (
        <Section title="Идёт сбор" action={{ label: "Все сделки", href: "/deals" }}>
          <List items={collecting.map((deal) => ({
            id: String(deal.id),
            icon: CATEGORY_ICON[deal.category],
            title: deal.title,
            meta: `Собрано ${pct(deal.collected_pct, 0)}${deal.days_left !== null ? ` · осталось ${deal.days_left} дн.` : ""}`,
            trailing: <span className="font-semibold tabular text-success">{pct(deal.investor_rate, 2)}</span>,
            href: `/deals/${deal.id}`,
          }))} />
        </Section>
      )}
    </Gate>
  );
}
