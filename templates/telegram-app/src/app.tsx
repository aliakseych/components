import type { MouseEvent } from "react";
import { TabBar } from "@/components/tab-bar";
import { useRouter } from "@/lib/router";
import { useChats } from "@/lib/store";
import { ChatScreen } from "@/screens/chat";
import { ChatList } from "@/screens/chat-list";
import { Profile } from "@/screens/profile";
import { Settings } from "@/screens/settings";

export function App() {
  const { path, go } = useRouter();
  const chats = useChats();
  const [, section, id, sub] = path.split("/");
  const root = !section || section === "settings";
  let screen = <ChatList />;
  if (section === "settings") screen = <Settings />;
  else if (section === "chats" && id) screen = sub === "info" ? <Profile id={id} key={id} /> : <ChatScreen id={id} key={id} />;

  // Links are plain anchors; route them through the router so the gallery's in-memory mode works too.
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href?.startsWith("/") || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    go(href);
  };

  return (
    <div className="mx-auto flex h-dvh max-w-md flex-col overflow-hidden bg-background" onClick={onClick}>
      <main className="flex min-h-0 flex-1 flex-col">{screen}</main>
      {root ? <TabBar path={section ? `/${section}` : "/"} unread={chats.reduce((n, c) => n + (c.muted ? 0 : c.unread), 0)} /> : null}
    </div>
  );
}
