import { Check, Clock } from "lucide-react";
import { List } from "@/components/kit/list-row";
import { dateShort, money } from "@/lib/format";

export interface ScheduleRow {
  label: string;
  sub?: string;
  amount: string | number;
  paid_at: string | null;
}

export function ScheduleTable({ rows }: { rows: ScheduleRow[] }) {
  return (
    <List items={rows.map((row, i) => ({
      id: `${row.label}-${i}`,
      icon: row.paid_at ? Check : Clock,
      title: row.label,
      meta: row.paid_at ? `Выплачено ${dateShort(row.paid_at)}` : row.sub,
      trailing: <span className="font-semibold tabular">{money(row.amount)}</span>,
    }))} />
  );
}
