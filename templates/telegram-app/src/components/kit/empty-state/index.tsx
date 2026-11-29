import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tiles = [
  { rotate: -8, x: -6, y: 0, hover: { rotate: -14, x: -18, y: 2 } },
  { rotate: 0, x: 0, y: -6, hover: { rotate: 0, x: 0, y: -10 } },
  { rotate: 8, x: 6, y: 0, hover: { rotate: 14, x: 18, y: 2 } },
];

export type IconStackProps = {
  /** One to three icons; they overlap at -8°, 0° and 8°, the middle raised. */
  icons: LucideIcon[];
  className?: string;
};

export function IconStack({ icons, className }: IconStackProps) {
  const reduce = useReducedMotion();
  const shown = icons.slice(0, 3);
  const slots = shown.length === 3 ? tiles : shown.length === 2 ? [tiles[0], tiles[2]] : [tiles[1]];
  return (
    <motion.div
      aria-hidden
      initial="rest"
      animate="rest"
      whileHover={reduce ? undefined : "fan"}
      className={cn("flex items-center justify-center", className)}
    >
      {shown.map((Icon, i) => {
        const t = slots[i];
        return (
          <motion.span
            key={i}
            variants={{
              rest: { rotate: t.rotate, x: t.x, y: t.y },
              fan: t.hover,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={cn(
              "flex size-12 items-center justify-center rounded-xl border bg-card text-muted-foreground shadow-md",
              i === 1 && shown.length === 3 && "z-10",
            )}
          >
            <Icon className="size-4" />
          </motion.span>
        );
      })}
    </motion.div>
  );
}

export type EmptyStateProps = {
  /** Icons for the tile stack (one to three). */
  icons: LucideIcon[];
  /** What is empty, in plain words. */
  title: string;
  /** One sentence that says what to do next. */
  description: string;
  /** The one call to action, usually a kit/tactile-button secondary. */
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ icons, title, description, action, className }: EmptyStateProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      className={cn("flex flex-col items-center px-6 py-10 text-center", className)}
    >
      <IconStack icons={icons} />
      <h3 className="mt-6 text-base font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </motion.div>
  );
}
