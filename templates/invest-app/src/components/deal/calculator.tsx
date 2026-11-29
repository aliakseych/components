"use client";

import { useState } from "react";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { List } from "@/components/kit/list-row";
import { Stat } from "@/components/kit/stat";
import { Input } from "@/components/ui/input";
import { dateShort, mln, money, pct } from "@/lib/format";
import type { DealDetail } from "@/lib/types";
import Link from "next/link";

const presets = [1_000_000, 5_000_000, 10_000_000, 25_000_000];

export function Calculator({ deal, initialAmount, inChat = false }: { deal: DealDetail; initialAmount?: number; inChat?: boolean }) {
  const min = Number(deal.min_investment);
  const max = deal.status === "collecting"
    ? Math.max(min, Number(deal.investors_amount) - Number(deal.collected_amount))
    : Math.max(min, 100_000_000);
  const [input, setInput] = useState(String(Math.min(max, Math.max(min, initialAmount ?? Number(deal.my_investment?.amount ?? 10_000_000)))));
  const amount = Number(input) || 0;
  const share = Number(deal.investors_amount) ? amount / Number(deal.investors_amount) : 0;
  const rows = deal.installments.map((item) => ({
    ...item,
    payout: Number(item.investors_payout) * share,
    income: Number(item.investors_income) * share,
  }));
  const income = rows.reduce((sum, row) => sum + row.income, 0);
  const total = rows.reduce((sum, row) => sum + row.payout, 0);
  const termRate = amount ? income / amount * 100 : 0;

  return (
    <ContentCard title="Калькулятор дохода" description={inChat ? deal.ticker : `Ставка ${pct(deal.investor_rate, 2)} годовых`}>
      <div className="space-y-4">
        <Input
          aria-label="Сумма вложения, сум"
          inputMode="numeric"
          value={input ? Number(input).toLocaleString("ru-RU") : ""}
          onChange={(event) => setInput(event.target.value.replace(/\D/g, "").slice(0, 12))}
          className="text-right text-2xl font-semibold tabular"
        />
        <input
          aria-label="Сумма вложения"
          type="range"
          min={min}
          max={max}
          step={1_000_000}
          value={Math.min(max, Math.max(min, amount))}
          onChange={(event) => setInput(event.target.value)}
          className="h-6 w-full cursor-pointer accent-brand"
        />
        <div className="flex flex-wrap gap-2">
          {presets.map((value) => (
            <Button key={value} size="sm" variant={amount === value ? "brand" : "secondary"} onClick={() => setInput(String(value))}>{mln(value)}</Button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Stat label="Вернётся" value={money(total)} />
          <Stat label="Доход" value={`+${money(income)}`} delta={`${pct(termRate, 2)} за ${deal.term_days} дней`} />
        </div>
        {!inChat && rows.length > 0 && (
          <List items={rows.map((row) => ({
            id: String(row.number),
            title: row.due_date ? dateShort(row.due_date) : `День ${row.day}`,
            meta: `+${money(row.income)} доход`,
            trailing: <span className="text-sm font-semibold tabular">{money(row.payout)}</span>,
          }))} />
        )}
        {inChat && (
          <Button asChild variant="secondary" className="w-full"><Link href={`/deals/${deal.id}`}>Открыть сделку</Link></Button>
        )}
      </div>
    </ContentCard>
  );
}
