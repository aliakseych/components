import { ArrowLeft, CheckCheck, Check, Image as ImageIcon, MessageCircle, Play, Reply, Send, X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/kit/empty-state";
import { ErrorState } from "@/components/kit/error-state";
import { LoadingState } from "@/components/kit/loading-state";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@/lib/router";
import { useScreenState } from "@/lib/screen-state";
import { markRead, react, sendMessage, useChat } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Chat, Message } from "@/sample/data";

const quickReactions = ["👍", "❤️", "🔥", "😂"];
const bars = [4, 9, 6, 12, 8, 14, 7, 10, 5, 13, 9, 6, 11, 4, 8, 12, 6, 9];

function senderOf(chat: Chat, from: string) {
  return chat.members?.[from]?.name ?? (from === "me" ? "You" : chat.title);
}

function Meta({ m }: { m: Message }) {
  return (
    <span className="float-right mt-1.5 ml-3 inline-flex items-center gap-0.5 text-xs opacity-70">
      {m.time}
      {m.from === "me" ? m.read ? <CheckCheck className="size-4" aria-label="Read" /> : <Check className="size-4" aria-label="Sent" /> : null}
    </span>
  );
}

function Bubble({ chat, m, quoted, selected, onSelect }: { chat: Chat; m: Message; quoted?: Message; selected: boolean; onSelect: () => void }) {
  const mine = m.from === "me";
  const author = chat.group && !mine ? chat.members?.[m.from] : undefined;
  let body: ReactNode = (
    <p className="break-words whitespace-pre-wrap">
      {m.text}
      <Meta m={m} />
    </p>
  );
  if (m.kind === "voice") {
    body = (
      <div className="flex min-w-48 items-center gap-3">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", mine ? "bg-bubble-out-foreground text-bubble-out" : "bg-brand text-brand-foreground")}>
          <Play className="size-4 fill-current" aria-hidden />
        </span>
        <span className="flex flex-1 flex-col gap-1">
          <span className="flex h-4 items-center gap-0.5" aria-hidden>
            {bars.map((h, i) => (
              <span className="w-0.5 rounded-full bg-current opacity-50" key={i} style={{ height: h }} />
            ))}
          </span>
          <span className="text-xs opacity-70 tabular-nums">Voice message, 0:{String(m.seconds).padStart(2, "0")}</span>
        </span>
        <Meta m={m} />
      </div>
    );
  } else if (m.kind === "photo") {
    // No image assets ship with the template: a tile in the chat's hue stands in for the photo.
    body = (
      <div
        className="relative -mx-2.5 -my-1.5 flex h-40 w-56 items-center justify-center overflow-hidden rounded-xl text-white"
        style={{ backgroundImage: `linear-gradient(135deg, oklch(0.78 0.1 ${chat.hue}), oklch(0.6 0.15 ${chat.hue + 60}))` }}
      >
        <ImageIcon className="size-4" aria-label="Photo" />
        <span className="absolute right-2 bottom-2 rounded-full bg-foreground/50 px-2 text-xs leading-5 tabular-nums">{m.time}</span>
      </div>
    );
  }
  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`Message from ${senderOf(chat, m.from)}`}
      onClick={onSelect}
      className={cn(
        "block max-w-[80%] rounded-2xl px-3 py-2 text-left text-sm leading-snug shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        mine ? "rounded-br-sm bg-bubble-out text-bubble-out-foreground" : "rounded-bl-sm border bg-bubble-in text-bubble-in-foreground",
        selected && "ring-2 ring-ring",
      )}
    >
      {author ? <span className="block text-xs font-medium text-brand">{author.name}</span> : null}
      {quoted ? (
        <span className="mb-1 block rounded-sm border-l-2 border-current bg-foreground/10 py-0.5 pr-2 pl-2 text-xs">
          <span className="block font-medium">{senderOf(chat, quoted.from)}</span>
          <span className="line-clamp-1 opacity-80">{quoted.text ?? (quoted.kind === "voice" ? "Voice message" : "Photo")}</span>
        </span>
      ) : null}
      {body}
      <span className="clear-both block" />
    </button>
  );
}

function Reactions({ chat, m }: { chat: Chat; m: Message }) {
  if (!m.reactions?.length) return null;
  return (
    <div className={cn("mt-1 flex flex-wrap gap-1", m.from === "me" && "justify-end")}>
      {m.reactions.map((r) => (
        <button
          key={r.emoji}
          type="button"
          aria-pressed={!!r.mine}
          onClick={() => react(chat.id, m.id, r.emoji)}
          className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs tabular-nums transition-colors duration-fast ease-out", r.mine ? "border-brand bg-brand text-brand-foreground" : "bg-card text-foreground hover:bg-muted")}
        >
          <span aria-hidden>{r.emoji}</span>
          {r.count}
        </button>
      ))}
    </div>
  );
}

export function ChatScreen({ id }: { id: string }) {
  const { back, go, path } = useRouter();
  const status = useScreenState();
  const chat = useChat(id);
  const [draft, setDraft] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const count = chat?.messages.length ?? 0;

  useEffect(() => {
    markRead(id);
  }, [id]);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [count, status]);

  const header = (
    <header className="flex h-14 shrink-0 items-center gap-1 border-b bg-background px-2">
      <Button variant="ghost" size="icon" aria-label="Back to chats" onClick={back}>
        <ArrowLeft />
      </Button>
      {chat ? (
        <a href={`/chats/${chat.id}/info`} className="flex min-w-0 flex-1 items-center gap-3 rounded-md px-1 py-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <Avatar hue={chat.hue} name={chat.title} size={36} />
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium">{chat.title}</span>
            <span className={cn("block truncate text-xs", chat.online ? "text-brand" : "text-muted-foreground")}>{chat.status}</span>
          </span>
        </a>
      ) : null}
    </header>
  );

  if (!chat)
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        {header}
        <EmptyState icons={[MessageCircle]} title="Chat not found" description="This chat was deleted or the link is wrong." action={<Button variant="secondary" onClick={() => go("/")}>Show all chats</Button>} />
      </div>
    );

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    sendMessage(chat.id, text, replyTo?.id);
    setDraft("");
    setReplyTo(null);
    setSelected(null);
  };
  const picked = chat.messages.find((m) => m.id === selected);

  let thread: ReactNode;
  if (status === "loading") thread = <LoadingState count={4} />;
  else if (status === "error")
    thread = (
      <ErrorState title="Unable to load messages" description="Check your connection and try again." action={<Button variant="secondary" onClick={() => go(path)}>Try again</Button>} />
    );
  else if (chat.messages.length === 0)
    thread = <EmptyState icons={[MessageCircle]} title="No messages yet" description={`Send the first message to ${chat.title}.`} />;
  else
    thread = (
      <>
        {chat.messages.map((m) => (
          <div className="contents" key={m.id}>
            {m.day ? <p className="my-2 self-center rounded-full bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground">{m.day}</p> : null}
            {m.kind === "service" ? (
              <p className="self-center rounded-full bg-muted px-3 py-0.5 text-xs text-muted-foreground">{m.text}</p>
            ) : (
              <div className={cn("flex flex-col", m.from === "me" ? "items-end" : "items-start")}>
                <Bubble chat={chat} m={m} quoted={chat.messages.find((x) => x.id === m.replyTo)} selected={selected === m.id} onSelect={() => setSelected(selected === m.id ? null : m.id)} />
                <Reactions chat={chat} m={m} />
                {selected === m.id ? (
                  <div className="mt-1 flex items-center gap-1 rounded-full border bg-card p-1 shadow-sm">
                    <Button size="sm" variant="ghost" onClick={() => { setReplyTo(m); setSelected(null); }}>
                      <Reply />
                      Reply
                    </Button>
                    {quickReactions.map((e) => (
                      <Button key={e} size="icon-sm" variant="ghost" aria-label={`React ${e}`} onClick={() => { react(chat.id, m.id, e); setSelected(null); }}>
                        <span aria-hidden>{e}</span>
                      </Button>
                    ))}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        ))}
        <div ref={end} />
      </>
    );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {header}
      <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto bg-muted px-3 py-3" aria-busy={status === "loading"}>
        {thread}
      </div>
      {chat.readOnly ? (
        <p className="shrink-0 border-t bg-background px-4 py-3 text-center text-sm text-muted-foreground">Only admins can post in this channel.</p>
      ) : (
        <footer className="shrink-0 border-t bg-background">
          {replyTo ? (
            <div className="flex items-center gap-2 border-b px-4 py-2 text-sm">
              <span className="h-8 w-0.5 rounded-full bg-brand" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-brand">Reply to {senderOf(chat, replyTo.from)}</span>
                <span className="block truncate text-muted-foreground">{replyTo.text ?? (replyTo.kind === "voice" ? "Voice message" : "Photo")}</span>
              </span>
              <Button variant="ghost" size="icon-sm" aria-label="Cancel reply" onClick={() => setReplyTo(null)}>
                <X />
              </Button>
            </div>
          ) : null}
          <form
            className="flex items-center gap-2 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <Input aria-label="Message" placeholder="Message" value={draft} onChange={(e) => setDraft(e.target.value)} />
            {draft.trim() ? (
              <Button type="submit" size="icon" aria-label="Send message">
                <Send />
              </Button>
            ) : null}
          </form>
        </footer>
      )}
    </div>
  );
}
