import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ListRowProps = {
  title: string;
  /** Second line: date, owner or other context. */
  meta?: string;
  /** Right side: a status badge, value or chip. */
  trailing?: ReactNode;
  icon?: LucideIcon;
  /** Makes the row a link. Without it the row is static. */
  href?: string;
};

export function ListRow({ title, meta, trailing, icon: Icon, href }: ListRowProps) {
  const body = (
    <>
      {Icon ? <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden /> : null}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        {meta ? <span className="block truncate text-sm text-muted-foreground">{meta}</span> : null}
      </span>
      {trailing ? <span className="shrink-0 text-sm">{trailing}</span> : null}
    </>
  );
  const base = "flex items-center gap-3 px-4 py-3";
  return href ? (
    <a href={href} className={cn(base, "transition-colors duration-fast ease-out hover:bg-muted focus-visible:bg-muted focus-visible:outline-none")}>
      {body}
    </a>
  ) : (
    <div className={base}>{body}</div>
  );
}

export type ListProps = {
  items: (ListRowProps & { id: string })[];
  className?: string;
};

export function List({ items, className }: ListProps) {
  const reduce = useReducedMotion();
  return (
    <ul className={cn("divide-y overflow-hidden rounded-xl border bg-card shadow-sm", className)}>
      {items.map((item, i) => (
        <motion.li
          key={item.id}
          initial={reduce ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1], delay: reduce ? 0 : i * 0.03 }}
        >
          <ListRow {...item} />
        </motion.li>
      ))}
    </ul>
  );
}
