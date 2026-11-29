"use client";

import { useRef, useState } from "react";
import { ChevronsRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// "Swipe to ..." confirms a money action with a gesture. onConfirm runs when the knob
// reaches the end; while the promise is pending a spinner shows. Enter and Space also confirm.
export function SwipeConfirm({
  label,
  onConfirm,
  disabled,
  className,
}: {
  label: string;
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const [x, setX] = useState(0);
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [width, setWidth] = useState(0);
  const KNOB = 48;
  const max = Math.max(0, width - KNOB - 8);

  async function release() {
    setDrag(false);
    if (max && x >= max * 0.9 && !busy) {
      setX(max);
      setBusy(true);
      try {
        await onConfirm();
      } finally {
        setBusy(false);
        setX(0);
      }
    } else setX(0);
  }

  const off = disabled || busy;
  const progress = max ? x / max : 0;
  return (
    <div
      ref={track}
      className={cn("relative h-14 w-full touch-none select-none overflow-hidden rounded-xl p-1 transition-colors", off && !busy ? "bg-muted" : "bg-brand", className)}
    >
      <div className="absolute inset-y-1 left-1 rounded-lg bg-success" style={{ width: x + KNOB, transition: drag ? "none" : "width .3s" }} />
      <span
        className={cn("pointer-events-none absolute inset-0 flex items-center justify-center pl-12 text-sm font-semibold", off && !busy ? "text-muted-foreground" : "text-brand-foreground")}
        style={{ opacity: 1 - progress }}
      >
        {label}
      </span>
      <button
        type="button"
        aria-label={label}
        disabled={off}
        onPointerDown={(e) => {
          if (off) return;
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
          setWidth(track.current?.offsetWidth ?? 0);
          start.current = e.clientX - x;
          setDrag(true);
        }}
        onPointerMove={(e) => drag && setX(Math.max(0, Math.min(max, e.clientX - start.current)))}
        onPointerUp={release}
        // The system interrupted the gesture (scroll, call): that is not consent, only reset.
        onPointerCancel={() => {
          setDrag(false);
          setX(0);
        }}
        onKeyDown={async (e) => {
          if ((e.key === "Enter" || e.key === " ") && !off) {
            e.preventDefault();
            setBusy(true);
            try {
              await onConfirm();
            } finally {
              setBusy(false);
            }
          }
        }}
        className="relative z-10 flex size-12 items-center justify-center rounded-lg bg-background text-brand shadow-sm disabled:opacity-60"
        style={{ transform: `translateX(${x}px)`, transition: drag ? "none" : "transform .3s" }}
      >
        {busy ? <Loader2 className="size-5 animate-spin" /> : <ChevronsRight className="size-5" />}
      </button>
    </div>
  );
}
