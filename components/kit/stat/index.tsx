import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type StatTone = "success" | "warning" | "info" | "danger";

export type StatProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  label: string;
  /** The exact value, already formatted. Never abbreviate or round it. */
  value: string;
  /** Change text such as "+12 this week". Nothing renders when omitted. */
  delta?: string;
  /** Colours the delta: up is success, down is danger. Defaults to up. */
  trend?: "up" | "down";
};

export function Stat({ label, value, delta, trend = "up", className, ...props }: StatProps) {
  const Arrow = trend === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <div className={cn("rounded-xl border bg-card p-6 shadow-sm", className)} {...props}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {delta ? (
        <p className={cn("mt-1 inline-flex items-center gap-1 text-sm", trend === "up" ? "text-success" : "text-danger")}>
          <Arrow className="size-4" aria-hidden />
          {delta}
        </p>
      ) : null}
    </div>
  );
}

const toneText: Record<StatTone, string> = {
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
  danger: "text-danger",
};
const toneStroke: Record<StatTone, string> = {
  success: "stroke-success",
  warning: "stroke-warning",
  info: "stroke-info",
  danger: "stroke-danger",
};

export type StatRingProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  label: string;
  /** Exact value shown in the ring centre. */
  value: string;
  /** Unit beside the value, such as "XP" or "%". */
  unit?: string;
  /** 0 to 100. Sets the arc length. */
  progress: number;
  tone?: StatTone;
};

const RADIUS = 34;
const CIRC = 2 * Math.PI * RADIUS;

export function StatRing({ label, value, unit, progress, tone = "info", className, ...props }: StatRingProps) {
  const reduce = useReducedMotion();
  const pct = Math.min(100, Math.max(0, progress));
  const offset = CIRC * (1 - pct / 100);
  return (
    <div className={cn("flex w-24 flex-col items-center text-center", className)} {...props}>
      <div className="relative size-24">
        <svg viewBox="0 0 80 80" className="size-full -rotate-90" aria-hidden>
          <circle cx="40" cy="40" r={RADIUS} fill="none" strokeWidth="5" className="stroke-border" />
          <motion.circle
            cx="40"
            cy="40"
            r={RADIUS}
            fill="none"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={{ strokeDashoffset: reduce ? offset : CIRC }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className={toneStroke[tone]}
          />
        </svg>
        <p className="absolute inset-0 flex items-center justify-center gap-0.5 text-base font-semibold tabular-nums">
          {value}
          {unit ? <span className={cn("text-xs font-medium", toneText[tone])}>{unit}</span> : null}
        </p>
      </div>
      <p className={cn("mt-2 text-sm font-medium", toneText[tone])}>{label}</p>
      <p className="text-xs text-muted-foreground">{Math.round(pct)}% progress</p>
    </div>
  );
}
