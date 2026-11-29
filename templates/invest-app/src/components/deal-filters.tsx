"use client";

import { useEffect, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LoaderCircle, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Pills } from "@/components/primitives";
import { CATEGORY_ICON, CATEGORY_LABEL, days, pct } from "@/lib/format";
import type { DealCategory } from "@/lib/types";
import { useScrollEdges } from "@/lib/motion";

const categories = Object.keys(CATEGORY_LABEL) as DealCategory[];
const fields = ["sort", "min_rate", "max_min_investment", "max_days_left"] as const;
type Field = typeof fields[number];
type Draft = Record<Field, string>;
const emptyDraft: Draft = { sort: "", min_rate: "", max_min_investment: "", max_days_left: "" };

export function DealFilters({ count, closed }: { count: number; closed: boolean }) {
  const router = useRouter();
  const chipsEdges = useScrollEdges();
  const pathname = usePathname();
  const params = useSearchParams();
  const query = params.toString();
  const qFromUrl = params.get("q") ?? "";
  const [search, setSearch] = useState(qFromUrl);
  // q last sent to the URL: when navigation catches up we leave the field alone,
  // the user may have typed further. Only external changes (reset, Back) overwrite it.
  const [sentQ, setSentQ] = useState(qFromUrl);
  const [previousQ, setPreviousQ] = useState(qFromUrl);
  if (previousQ !== qFromUrl) {
    setPreviousQ(qFromUrl);
    if (qFromUrl !== sentQ) {
      setSentQ(qFromUrl);
      setSearch(qFromUrl);
    }
  }
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const selected = (params.get("category") ?? "").split(",").filter(Boolean);
  const activeCount = fields.filter((field) => params.has(field) && params.get(field) !== "relevance").length;

  function update(changes: Record<string, string>) {
    const next = new URLSearchParams(query);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const suffix = next.toString();
    startTransition(() => router.replace(suffix ? `${pathname}?${suffix}` : pathname));
  }

  useEffect(() => {
    if (search.trim() === (params.get("q") ?? "")) return;
    const timer = window.setTimeout(() => {
      setSentQ(search.trim());
      update({ q: search.trim() });
    }, 300);
    return () => window.clearTimeout(timer);
    // The timer tracks the current URL and input, not the transition state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, query]);

  function showDrawer(value: boolean) {
    if (value) setDraft(Object.fromEntries(fields.map((field) => [field, params.get(field) ?? ""])) as Draft);
    setOpen(value);
  }

  function options(field: Field, title: string, values: [string, string][]) {
    const current = draft[field] || (field === "sort" ? "relevance" : "");
    return (
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-semibold">{title}</legend>
        <Pills label={title} value={current} onChange={(value) => setDraft({ ...draft, [field]: value })} items={values.map(([value, label]) => ({ value, label }))} />
      </fieldset>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Бензин, хлопок, Ташкент" aria-label="Поиск сделок" className="px-9" />
        {pending && <LoaderCircle className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin" aria-hidden />}
        {search && !pending && <button type="button" aria-label="Очистить поиск" onClick={() => setSearch("")} className="absolute right-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center"><X className="size-4" /></button>}
      </div>
      {closed && (
        <Pills label="Статус выплат" value={params.get("status") ?? ""} onChange={(value) => update({ status: value })} items={[{ value: "", label: "Все" }, { value: "active", label: "Идут выплаты" }, { value: "completed", label: "Выплачено" }]} />
      )}
      <div ref={chipsEdges} data-testid="category-chips" className="edge-fade-x -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {categories.map((category) => {
          const Icon = CATEGORY_ICON[category];
          const isSelected = selected.includes(category);
          return (
            <Button key={category} size="sm" variant={isSelected ? "brand" : "secondary"} aria-pressed={isSelected} className="shrink-0" onClick={() => update({ category: (isSelected ? selected.filter((item) => item !== category) : [...selected, category]).join(",") })}>
              <Icon />{CATEGORY_LABEL[category]}
            </Button>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Найдено: {count}</p>
        <Drawer open={open} onOpenChange={showDrawer}>
          <DrawerTrigger asChild>
            <Button variant="secondary" size="sm"><SlidersHorizontal />Фильтры{activeCount > 0 ? ` · ${activeCount}` : ""}</Button>
          </DrawerTrigger>
          <DrawerContent className="mx-auto max-h-screen max-w-md overflow-y-auto px-4 pb-6">
            <DrawerTitle className="mt-4 text-2xl font-semibold">Фильтры</DrawerTitle>
            <DrawerDescription className="sr-only">Настройте параметры поиска сделок</DrawerDescription>
            <div className="mt-5 space-y-5">
              {options("sort", "Сортировка", [["relevance", "Подходящие"], ["rate", "Доходность"], ...(!closed ? [["deadline", "Скоро закроются"] as [string, string]] : []), ["collected", "Собрано"], ["new", "Новые"], ["amount", "Сумма"]])}
              {options("min_rate", "Доходность от", [["", "Любая"], ["15", pct(15)], ["18", pct(18)], ["19", pct(19)]])}
              {options("max_min_investment", "Вход до", [["", "Любой"], ["1000000", "1 млн"], ["5000000", "5 млн"], ["10000000", "10 млн"]])}
              {!closed && options("max_days_left", "Закроется за", [["", "Любое"], ["3", days(3)], ["7", days(7)]])}
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="secondary" className="flex-1" onClick={() => setDraft(emptyDraft)}>Сбросить</Button>
              <Button className="flex-1" onClick={() => { update(draft); setOpen(false); }}>Показать</Button>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
}
