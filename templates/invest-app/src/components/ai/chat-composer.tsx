"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";

export function ChatComposer({ pending, onSend }: { pending: boolean; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText("");
      }}
      className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2"
    >
      <fieldset disabled={pending} className="flex items-center gap-2 disabled:opacity-60">
        <Input aria-label="Сообщение" placeholder="Спросите об инвестициях" value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="submit" size="icon" aria-label="Отправить" disabled={!text.trim()}><ArrowUp /></Button>
      </fieldset>
    </form>
  );
}
