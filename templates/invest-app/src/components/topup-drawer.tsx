"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { AmountInput } from "@/components/amount-input";
import { Button } from "@/components/kit/tactile-button";
import { Pills } from "@/components/primitives";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { SwipeConfirm } from "@/components/viz/swipe-confirm";
import { api, ApiError } from "@/lib/api";
import { money } from "@/lib/format";
import type { Investor } from "@/lib/types";

const PRESETS = [1_000_000, 2_000_000, 5_000_000, 10_000_000];

export function TopupDrawer() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    try {
      await api<Investor>("/account/topup/", { method: "POST", body: JSON.stringify({ amount }) });
      toast.success(`Счёт пополнен на ${money(amount)}`);
      setOpen(false);
      setAmount(0);
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось пополнить");
    }
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild><Button>Пополнить счёт</Button></DrawerTrigger>
      <DrawerContent className="mx-auto max-w-md">
        <div className="space-y-4 p-4 pb-8">
          <DrawerHeader className="p-0 text-left">
            <DrawerTitle className="text-2xl font-semibold">Пополнить счёт</DrawerTitle>
            <DrawerDescription className="sr-only">Введите сумму и подтвердите пополнение</DrawerDescription>
          </DrawerHeader>
          <AmountInput value={amount} onChange={setAmount} label="Сумма пополнения" />
          <Pills label="Быстрый выбор суммы" value={String(amount)} onChange={(value) => setAmount(Number(value))} items={PRESETS.map((value) => ({ value: String(value), label: `${value / 1_000_000} млн` }))} />
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <SwipeConfirm label="Потяните, чтобы пополнить" onConfirm={submit} disabled={!amount} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
