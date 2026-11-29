import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionProps = {
  title: string;
  description?: string;
  /** Optional link shown at the right of the heading, such as "View all". */
  action?: { label: string; href: string };
  children: ReactNode;
  className?: string;
};

export function Section({ title, description, action, children, className }: SectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold">{title}</h2>
          {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action ? (
          <a
            href={action.href}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand transition-colors duration-fast ease-out hover:underline"
          >
            {action.label}
            <ArrowRight className="size-4" aria-hidden />
          </a>
        ) : null}
      </div>
      {children}
    </section>
  );
}
