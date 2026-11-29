"use client";

export function Thinking({ working, elapsed }: { working: boolean; elapsed?: number }) {
  if (!working && elapsed === undefined) return null;
  return (
    <p className="py-1 text-sm text-muted-foreground" role={working ? "status" : undefined}>
      {working ? "Думаю…" : `Думал ${elapsed} с`}
    </p>
  );
}
