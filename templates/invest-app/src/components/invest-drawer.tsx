"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { AmountInput } from "@/components/amount-input";
import { Button } from "@/components/kit/tactile-button";
import { Stat } from "@/components/kit/stat";
import { Pills } from "@/components/primitives";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { SwipeConfirm } from "@/components/viz/swipe-confirm";
import { api, ApiError } from "@/lib/api";
import { money } from "@/lib/format";
import type { DealDetail } from "@/lib/types";

export function InvestDrawer({ deal, balance }: { deal: DealDetail; balance: string }) {
  const router = useRouter();
  const [amount, setAmount] = useState(0);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(0);
  const all = Math.max(0, Math.floor(Math.min(Number(balance), Number(deal.investors_amount) - Number(deal.collected_amount))));
  const share = Number(deal.investors_amount) ? amount / Number(deal.investors_amount) : 0;
  const total = deal.installments.reduce((sum, i) => sum + Number(i.investors_payout) * share, 0);
  const income = deal.installments.reduce((sum, i) => sum + Number(i.investors_income) * share, 0);
  const presets = [1_000_000, 5_000_000, 10_000_000].map((v) => ({ value: String(v), label: `${v / 1_000_000} млн` }));

  async function submit() {
    setError("");
    try {
      await api<DealDetail>(`/deals/${deal.id}/invest/`, { method: "POST", body: JSON.stringify({ amount }) });
      setDone(amount);
      toast.success(`Вы вложили ${money(amount)}`);
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось отправить");
    }
  }

  return (
    <Drawer onOpenChange={(open) => {
      if (!open) {
        setAmount(0);
        setConsent(false);
        setError("");
        setDone(0);
      }
    }}>
      <DrawerTrigger asChild><Button>Вложить</Button></DrawerTrigger>
      <DrawerContent className="mx-auto max-w-md">
        <DrawerDescription className="sr-only">Выберите сумму и подтвердите вложение</DrawerDescription>
        {done ? (
          <div className="flex flex-col items-center gap-4 p-6 pb-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-success-muted text-success"><Check className="size-8" /></span>
            <DrawerTitle className="text-2xl font-semibold tabular">{money(done)} в работе</DrawerTitle>
            <Button asChild className="w-full"><Link href={`/portfolio/${deal.id}`}>К вложению</Link></Button>
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto p-4 pb-8">
            <DrawerHeader className="p-0 text-left">
              <DrawerTitle className="text-2xl font-semibold">Сколько вложить?</DrawerTitle>
              <p className="text-sm text-muted-foreground">На счёте {money(balance)}</p>
            </DrawerHeader>
            <AmountInput value={amount} onChange={setAmount} />
            <div className="flex flex-wrap gap-2">
              <Pills label="Быстрый выбор суммы" value={String(amount)} onChange={(value) => setAmount(Number(value))} items={presets} />
              <Button size="sm" variant={all > 0 && amount === all ? "brand" : "secondary"} disabled={all <= 0} onClick={() => setAmount(all)}>Всё</Button>
            </div>
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-muted p-4">
              <Stat label="Вернётся" value={money(total)} />
              <Stat label="Доход" value={`+${money(income)}`} />
            </div>
            <button type="button" role="switch" aria-checked={consent} onClick={() => setConsent(!consent)} className="flex min-h-11 w-full items-center justify-between gap-3 text-left text-sm">
              <span>Понимаю: это не вклад</span>
              <span className={`flex h-6 w-10 shrink-0 items-center rounded-full p-1 ${consent ? "justify-end bg-brand" : "justify-start bg-border"}`}>
                <span className="size-4 rounded-full bg-background shadow-sm" />
              </span>
            </button>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <SwipeConfirm label="Потяните, чтобы вложить" disabled={amount <= 0 || !consent} onConfirm={submit} />
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
