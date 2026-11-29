import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { AskAiButton } from "@/components/ai/ask-ai-button";
import { DealCard } from "@/components/deal-card";
import { DealFilters } from "@/components/deal-filters";
import { EmptyState } from "@/components/kit/empty-state";
import { PageHeader } from "@/components/kit/page-header";
import { Pills } from "@/components/primitives";
import { Gate, Screen } from "@/components/screen";
import { CATEGORY_LABEL, days, pct } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import { useRouter, useSearchParams } from "next/navigation";
import type { DealCategory, DealSummary } from "@/lib/types";

type DealsResponse = { items: DealSummary[]; count: number };

export function DealsView({ closed = false }: { closed?: boolean }) {
  useTitle("Сделки");
  return (
    <Screen>
      <Suspense>
        <DealsContent closed={closed} />
      </Suspense>
    </Screen>
  );
}

const SORT_LABELS: Record<string, string> = { relevance: "Подходящие", rate: "Доходность", deadline: "Скоро закроются", collected: "Собрано", new: "Новые", amount: "Сумма" };

function DealsContent({ closed }: { closed: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const values: Record<string, string | string[] | undefined> = {};
  for (const key of new Set(searchParams.keys())) {
    const all = searchParams.getAll(key);
    values[key] = all.length > 1 ? all : all[0];
  }
  const query = new URLSearchParams();
  for (const key of ["q", "category", "sort", "min_rate", "max_min_investment", "max_days_left"]) {
    const value = values[key];
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
    else if (value) query.set(key, value);
  }
  const status = values.status;
  query.set("status", closed && (status === "active" || status === "completed") ? status : closed ? "closed" : "open");
  const category = typeof values.category === "string" ? values.category.split(",").filter(Boolean) : [];
  const filters = [
    closed && (status === "active" || status === "completed") ? `Статус выплат: ${status === "active" ? "Идут выплаты" : "Выплачено"}` : "",
    typeof values.q === "string" && values.q ? `Поиск: ${values.q}` : "",
    category.length ? `Категории: ${category.map((value) => CATEGORY_LABEL[value as DealCategory] ?? value).join(", ")}` : "",
    typeof values.sort === "string" && values.sort && values.sort !== "relevance" ? `Сортировка: ${SORT_LABELS[values.sort] ?? values.sort}` : "",
    typeof values.min_rate === "string" && values.min_rate ? `Доходность от: ${["15", "18", "19"].includes(values.min_rate) ? pct(Number(values.min_rate)) : values.min_rate}` : "",
    typeof values.max_min_investment === "string" && values.max_min_investment ? `Вход до: ${values.max_min_investment}` : "",
    typeof values.max_days_left === "string" && values.max_days_left ? `Закроется за: ${["3", "7"].includes(values.max_days_left) ? days(Number(values.max_days_left)) : values.max_days_left}` : "",
  ].filter(Boolean).join("; ");
  const result = useApi<DealsResponse>(`/deals/?${query}`);
  const openCount = useApi<DealsResponse>(`/deals/?${new URLSearchParams({ status: "open" })}`).data?.count;
  const closedCount = useApi<DealsResponse>(`/deals/?${new URLSearchParams({ status: "closed" })}`).data?.count;
  const deals = result.data;
  return (
    <>
      <PageHeader title="Сделки" secondaryAction={<AskAiButton question="Подбери сделку под меня" title="Сделки" block={closed ? "Сделки — выплаты" : "Сделки — сбор"} filters={filters || undefined} />} />
      <Pills
        label="Раздел сделок"
        value={closed ? "closed" : "open"}
        onChange={(value) => router.push(value === "closed" ? "/deals/closed" : "/deals")}
        items={[{ value: "open", label: `Сбор${openCount === undefined ? "" : ` · ${openCount}`}` }, { value: "closed", label: `Выплаты${closedCount === undefined ? "" : ` · ${closedCount}`}` }]}
      />
      <Gate status={result.status}>
        {deals && (
          <>
            <DealFilters count={deals.count} closed={closed} />
            {deals.items.length ? (
              <div className="stagger space-y-3">{deals.items.map((deal) => <DealCard key={deal.id} deal={deal} />)}</div>
            ) : (
              <EmptyState icons={[SearchX]} title="Ничего не нашли" description="Измените запрос или сбросьте фильтры." />
            )}
          </>
        )}
      </Gate>
    </>
  );
}
