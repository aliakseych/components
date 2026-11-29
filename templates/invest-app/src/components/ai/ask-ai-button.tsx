"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { askAi, type AskAiDetail } from "@/lib/ask-ai";

// Opens the assistant with a question about the current page or block.
export function AskAiButton({ label = "Спросить ИИ", className, ...detail }: AskAiDetail & { label?: string; className?: string }) {
  return (
    <Button variant="secondary" className={className} onClick={() => askAi(detail)}>
      <Sparkles />
      {label}
    </Button>
  );
}
