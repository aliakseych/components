import { Building2, Fuel, Sprout, Wheat } from "lucide-react";
import type { DealCategory, DealStatus } from "./types";

const int = (n: number) => Math.round(n).toLocaleString("ru-RU");

export function money(v: string | number) {
  return `${int(Number(v))} сум`;
}

export function mln(v: string | number) {
  const n = Number(v);
  if (Math.abs(n) < 1e6) return money(n);
  return `${(n / 1e6).toFixed(2).replace(".", ",").replace(/,00$/, "")}млн`;
}

// Сокращения пишутся слитно («19,97%», «60т», «5млн»), слова — через пробел («3 дн.», «1 000 000 сум»).
export function pct(v: string | number, digits = 1) {
  return `${Number(Number(v).toFixed(digits)).toLocaleString("ru-RU", { maximumFractionDigits: digits })}%`;
}

export function qty(v: string | number, unit = "т") {
  return `${Number(v).toLocaleString("ru-RU", { maximumFractionDigits: 2 })}${unit}`;
}

export function days(n: number) {
  return `${n} дн.`;
}

export function dateShort(iso: string) {
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short" }).format(new Date(iso)).replace(".", "");
}

export function dateLong(iso: string) {
  return new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" })
    .format(new Date(iso))
    .replace(" г.", "");
}

export function plural(n: number, forms: [string, string, string]) {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b > 1 && b < 5) return forms[1];
  if (b === 1) return forms[0];
  return forms[2];
}

export const STATUS_LABEL: Record<DealStatus, string> = {
  collecting: "Сбор",
  active: "Выкуп",
  completed: "Завершена",
};

export const STATUS_TONE = { collecting: "info", active: "warning", completed: "neutral" } as const;

export const CATEGORY_LABEL: Record<DealCategory, string> = {
  fuel: "Топливо",
  agro: "Агро",
  food: "Продукты",
  construction: "Стройка",
};

export const CATEGORY_ICON = { fuel: Fuel, agro: Sprout, food: Wheat, construction: Building2 };

// Category colour: tile background, text, stroke, bar and the chart variable.
export const CATEGORY_TONE: Record<DealCategory, { bg: string; fg: string; stroke: string; bar: string; color: string }> = {
  fuel: { bg: "bg-chart-3/20", fg: "text-foreground", stroke: "stroke-chart-3", bar: "bg-chart-3", color: "var(--chart-3)" },
  agro: { bg: "bg-chart-1/20", fg: "text-foreground", stroke: "stroke-chart-1", bar: "bg-chart-1", color: "var(--chart-1)" },
  food: { bg: "bg-chart-2/20", fg: "text-foreground", stroke: "stroke-chart-2", bar: "bg-chart-2", color: "var(--chart-2)" },
  construction: { bg: "bg-chart-4/20", fg: "text-foreground", stroke: "stroke-chart-4", bar: "bg-chart-4", color: "var(--chart-4)" },
};
