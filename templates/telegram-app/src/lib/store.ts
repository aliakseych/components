// In-memory chat state, shared by every screen. Replace with your API client.
import { useSyncExternalStore } from "react";
import { type Chat, chats as sample, type Message } from "@/sample/data";

let state: Chat[] = sample;
const listeners = new Set<() => void>();

function set(next: Chat[]) {
  state = next;
  listeners.forEach((l) => l());
}
function update(id: string, fn: (c: Chat) => Chat) {
  set(state.map((c) => (c.id === id ? fn(c) : c)));
}

export function useChats() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}

export function useChat(id: string) {
  return useChats().find((c) => c.id === id);
}

export const toggleMute = (id: string) => update(id, (c) => ({ ...c, muted: !c.muted }));
export const markRead = (id: string) => update(id, (c) => (c.unread ? { ...c, unread: 0 } : c));

export function sendMessage(id: string, text: string, replyTo?: string) {
  const time = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  update(id, (c) => ({ ...c, messages: [...c.messages, { id: `s${c.messages.length}`, from: "me", kind: "text", text, time, replyTo }] }));
}

export function react(id: string, messageId: string, emoji: string) {
  update(id, (c) => ({
    ...c,
    messages: c.messages.map((m): Message => {
      if (m.id !== messageId) return m;
      const list = m.reactions ?? [];
      const hit = list.find((r) => r.emoji === emoji);
      if (!hit) return { ...m, reactions: [...list, { emoji, count: 1, mine: true }] };
      const next = hit.mine ? { ...hit, count: hit.count - 1, mine: false } : { ...hit, count: hit.count + 1, mine: true };
      return { ...m, reactions: list.map((r) => (r === hit ? next : r)).filter((r) => r.count > 0) };
    }),
  }));
}
