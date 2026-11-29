"use client";

import { Copy, ExternalLink, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { dateLong, money } from "@/lib/format";
import type { Company } from "@/lib/types";

export function CopyInn({ inn }: { inn: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(inn);
      toast.success("Скопировано");
    } catch {
      toast.error("Не удалось скопировать");
    }
  }
  return <Button variant="secondary" size="sm" onClick={copy} aria-label="Скопировать ИНН">ИНН {inn}<Copy /></Button>;
}

export function RequisitesCard({ company }: { company: Company }) {
  const rows = [
    ["Форма", company.legal_form],
    ["Полное название", company.legal_name],
    ["Директор", company.director],
    ["Регистрация", company.registered_at ? dateLong(company.registered_at) : null],
    ["Уставный капитал", company.charter_capital != null ? money(company.charter_capital) : null],
    ["Сотрудников", company.employees != null ? company.employees.toLocaleString("ru-RU") : null],
    ["Деятельность", company.activity],
    ["Адрес", company.address],
    ["Источник погашения", company.repayment_source],
  ].filter((row): row is [string, string] => Boolean(row[1]));
  return (
    <ContentCard title="Реквизиты">
      <div className="space-y-4">
        <dl className="divide-y divide-border">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-3 text-sm">
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <Button asChild variant="secondary" size="sm">
          <a href={company.orginfo_url} target="_blank" rel="noopener noreferrer">
            {company.orginfo_direct ? <>Открыть на orginfo.uz <ExternalLink /></> : <>Найти на orginfo.uz по ИНН <Search /></>}
          </a>
        </Button>
      </div>
    </ContentCard>
  );
}
