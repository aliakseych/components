import { BellOff, CheckCheck, MessageCircle, Pin, Search, SearchX } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/kit/empty-state";
import { ErrorState } from "@/components/kit/error-state";
import { LoadingState } from "@/components/kit/loading-state";
import { PageHeader } from "@/components/kit/page-header";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@/lib/router";
import { useScreenState } from "@/lib/screen-state";
import { useChats } from "@/lib/store";
import { cn } from "@/lib/utils";
import { type Chat, folders, preview } from "@/sample/data";

function ChatRow({ chat }: { chat: Chat }) {
  const last = chat.messages[chat.messages.length - 1];
  const mine = last?.from === "me";
  const sender = chat.group && last && !mine && last.kind !== "service" ? chat.members?.[last.from]?.name.split(" ")[0] : undefined;
  return (
    <li>
      <a href={`/chats/${chat.id}`} className="flex items-center gap-3 px-4 py-3 transition-colors duration-fast ease-out hover:bg-muted focus-visible:bg-muted focus-visible:outline-none">
        <Avatar hue={chat.hue} name={chat.title} online={chat.online} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate text-sm font-medium">{chat.title}</span>
            {chat.muted ? <BellOff className="size-4 shrink-0 text-muted-foreground" aria-label="Muted" /> : null}
            {last ? (
              <span className="ml-auto flex shrink-0 items-center gap-1 text-xs text-muted-foreground tabular-nums">
                {mine ? <CheckCheck className={cn("size-4", last.read && "text-brand")} aria-label={last.read ? "Read" : "Sent"} /> : null}
                {last.time}
              </span>
            ) : null}
          </span>
          <span className="mt-0.5 flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
              {sender ? <span className="text-foreground">{sender}: </span> : null}
              {preview(chat)}
            </span>
            {chat.pinned && !chat.unread ? <Pin className="size-4 shrink-0 text-muted-foreground" aria-label="Pinned" /> : null}
            {chat.unread > 0 ? (
              <span
                className={cn("min-w-5 shrink-0 rounded-full px-1.5 text-center text-xs leading-5 tabular-nums", chat.muted ? "bg-muted text-muted-foreground" : "bg-brand text-brand-foreground")}
                aria-label={`${chat.unread} unread`}
              >
                {chat.unread}
              </span>
            ) : null}
          </span>
        </span>
      </a>
    </li>
  );
}

export function ChatList() {
  const { params, go } = useRouter();
  const status = useScreenState();
  const chats = useChats();
  const [query, setQuery] = useState("");
  const folder = params.get("folder") ?? "all";
  const q = query.trim().toLowerCase();

  const inFolder = chats.filter((c) => (folder === "all" ? true : folder === "unread" ? c.unread > 0 : c.folders.includes(folder)));
  const visible = inFolder.filter((c) => !q || c.title.toLowerCase().includes(q) || preview(c).toLowerCase().includes(q)).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  const unread = chats.reduce((n, c) => n + (c.muted ? 0 : c.unread), 0);
  const unreadChats = chats.filter((c) => !c.muted && c.unread > 0).length;
  const folderTitle = folders.find((f) => f.id === folder)?.title ?? "All";

  let body;
  if (status === "loading") body = <LoadingState count={5} />;
  else if (status === "error")
    body = (
      <ErrorState
        title="Unable to load chats"
        description="Check your connection and try again."
        action={
          <Button variant="secondary" onClick={() => go("/")}>
            Try again
          </Button>
        }
      />
    );
  else if (chats.length === 0)
    body = <EmptyState icons={[MessageCircle]} title="No chats yet" description="Chats with your contacts appear here." />;
  else if (visible.length === 0)
    body = q ? (
      <EmptyState
        icons={[SearchX]}
        title={`No chats match “${query.trim()}”`}
        description={`Nothing in ${folderTitle.toLowerCase()} has that name or text.`}
        action={
          <Button variant="secondary" onClick={() => setQuery("")}>
            Clear search
          </Button>
        }
      />
    ) : (
      <EmptyState
        icons={[MessageCircle]}
        title={`No chats in ${folderTitle.toLowerCase()}`}
        description="Chats that belong to this folder appear here."
        action={
          <Button variant="secondary" onClick={() => go("/")}>
            Show all chats
          </Button>
        }
      />
    );
  else body = <ul className="divide-y overflow-hidden rounded-xl border bg-card shadow-sm">{visible.map((c) => <ChatRow chat={c} key={c.id} />)}</ul>;

  return (
    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-6">
      <PageHeader title="Chats" description={status !== "ready" ? undefined : unread > 0 ? `${unread} unread ${unread === 1 ? "message" : "messages"} in ${unreadChats} ${unreadChats === 1 ? "chat" : "chats"}.` : "You are all caught up."} />
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input type="search" aria-label="Search chats" placeholder="Search chats" className="pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" role="group" aria-label="Folders">
        {folders.map((f) => {
          const count = chats.filter((c) => (f.id === "all" || f.id === "unread" ? false : c.folders.includes(f.id))).reduce((n, c) => n + (c.muted ? 0 : c.unread), 0);
          const active = f.id === folder;
          return (
            <Button key={f.id} size="sm" variant={active ? "secondary" : "ghost"} aria-pressed={active} className={active ? "text-foreground" : undefined} onClick={() => go(f.id === "all" ? "/" : `/?folder=${f.id}`)}>
              {f.title}
              {count > 0 ? <span className="rounded-full bg-brand px-1.5 text-xs text-brand-foreground tabular-nums">{count}</span> : null}
            </Button>
          );
        })}
      </div>
      {body}
    </div>
  );
}
