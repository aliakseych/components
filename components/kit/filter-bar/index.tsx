import { Search } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export type FilterOption = { value: string; label: string };

export type FilterSelect = {
  id: string;
  label: string;
  options: FilterOption[];
  value?: string;
  /** Disables the select until the filter it depends on has a value. */
  disabled?: boolean;
  /** Shown under a disabled select, such as "Select a subject first". */
  disabledHint?: string;
};

export type FilterBarProps = {
  search?: { value: string; placeholder?: string; onChange: (value: string) => void };
  selects: FilterSelect[];
  onSelectChange: (id: string, value: string) => void;
  /** Number of results Apply will show. */
  count: number;
  onApply: () => void;
  className?: string;
};

export function FilterBar({ search, selects, onSelectChange, count, onApply, className }: FilterBarProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-start", className)}>
      {search ? (
        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            type="search"
            aria-label="Search"
            className="pl-9"
            value={search.value}
            placeholder={search.placeholder ?? "Search"}
            onChange={(e) => search.onChange(e.target.value)}
          />
        </div>
      ) : null}
      {selects.map((s) => (
        <div key={s.id} className="sm:w-48">
          <Select value={s.value} disabled={s.disabled} onValueChange={(v) => onSelectChange(s.id, v)}>
            <SelectTrigger aria-label={s.label} className="w-full">
              <SelectValue placeholder={s.label} />
            </SelectTrigger>
            <SelectContent>
              {s.options.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {s.disabled && s.disabledHint ? <p className="mt-1 text-xs text-muted-foreground">{s.disabledHint}</p> : null}
        </div>
      ))}
      <Button onClick={onApply}>
        Show {count} {count === 1 ? "result" : "results"}
      </Button>
    </div>
  );
}
