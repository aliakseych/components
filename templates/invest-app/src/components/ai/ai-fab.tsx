"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { AiChat } from "@/components/ai/ai-chat";
import { Button } from "@/components/kit/tactile-button";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { askAiEvent, type AskAiDetail } from "@/lib/ask-ai";

export function AiFab() {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(() => searchParams.get("ai") === "open");
  const [queue, setQueue] = useState<(AskAiDetail & { page: string })[]>([]);
  const [viewport, setViewport] = useState<{ height: number; bottom: number } | null>(null);
  useEffect(() => {
    const handle = (event: Event) => {
      const detail = (event as CustomEvent<AskAiDetail>).detail;
      if (!detail?.question?.trim()) return;
      setQueue((current) => [...current, { ...detail, page: pathname }]);
      setOpen(true);
    };
    window.addEventListener(askAiEvent(), handle);
    return () => window.removeEventListener(askAiEvent(), handle);
  }, [pathname]);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv || !open) return;
    const update = () => setViewport({ height: vv.height, bottom: Math.max(0, window.innerHeight - vv.height - vv.offsetTop) });
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => { vv.removeEventListener("resize", update); vv.removeEventListener("scroll", update); };
  }, [open]);
  const hidden = ["/login", "/register", "/onboarding", "/offline"].some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (hidden) return null;
  return (
    <Drawer open={open} onOpenChange={setOpen} repositionInputs={false}>
      <div className="pointer-events-none fixed inset-x-0 bottom-20 z-40 mx-auto max-w-md">
        <Button variant="brand" size="icon" onClick={() => setOpen(true)} aria-label="Открыть ИИ-помощника" className="pointer-events-auto ml-auto mr-4 shadow-md"><Sparkles /></Button>
      </div>
      <DrawerContent aria-describedby={undefined} style={viewport ? { height: viewport.height * 0.92, maxHeight: viewport.height * 0.92, bottom: viewport.bottom } : undefined} className="mx-auto h-[92dvh] max-h-[92dvh] max-w-md overflow-hidden bg-background pt-2 data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
        <DrawerTitle className="sr-only">ИИ-помощник</DrawerTitle>
        <AiChat onDealClick={() => setOpen(false)} queuedQuestion={queue[0]} onQuestionConsumed={() => setQueue((current) => current.slice(1))} />
      </DrawerContent>
    </Drawer>
  );
}
