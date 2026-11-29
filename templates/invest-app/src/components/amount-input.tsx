"use client";

import { Input } from "@/components/ui/input";

export function AmountInput({ value, onChange, label = "Сумма вложения" }: { value: number; onChange: (v: number) => void; label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <Input
        aria-label={label}
        inputMode="numeric"
        className="text-right text-2xl font-semibold tabular"
        placeholder="0"
        value={value ? value.toLocaleString("ru-RU") : ""}
        onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, "").slice(0, 13)))}
      />
      <span className="text-sm text-muted-foreground">сум</span>
    </div>
  );
}
