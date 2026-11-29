import { ArrowLeft, Bell, BellOff, Image as ImageIcon, MessageCircle, SearchX } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/kit/empty-state";
import { List } from "@/components/kit/list-row";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Button } from "@/components/kit/tactile-button";
import { useRouter } from "@/lib/router";
import { toggleMute, useChat } from "@/lib/store";

export function Profile({ id }: { id: string }) {
  const { back, go } = useRouter();
  const chat = useChat(id);
  const back_ = (
    <div className="flex h-14 shrink-0 items-center border-b px-2">
      <Button variant="ghost" size="icon" aria-label="Back" onClick={back}>
        <ArrowLeft />
      </Button>
    </div>
  );
  if (!chat)
    return (
      <>
        {back_}
        <EmptyState icons={[SearchX]} title="Chat not found" description="This chat was deleted or the link is wrong." action={<Button variant="secondary" onClick={() => go("/")}>Show all chats</Button>} />
      </>
    );

  const details = [
    { id: "phone", title: chat.phone, meta: "Phone" },
    { id: "username", title: chat.username, meta: "Username" },
    { id: "bio", title: chat.bio, meta: "Bio" },
  ].filter((d): d is { id: string; title: string; meta: string } => !!d.title);
  const members = chat.members ? [{ id: "me", title: "You" }, ...Object.entries(chat.members).map(([mid, m]) => ({ id: mid, title: m.name }))] : [];

  return (
    <>
      {back_}
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-6">
        <div className="flex flex-col items-center gap-4">
          <Avatar hue={chat.hue} name={chat.title} size={88} online={chat.online} />
          <PageHeader variant="centered" title={chat.title} description={chat.status} action={<Button onClick={() => go(`/chats/${chat.id}`)}><MessageCircle />Open chat</Button>} secondaryAction={<Button variant="secondary" aria-pressed={!!chat.muted} onClick={() => toggleMute(chat.id)}>{chat.muted ? <Bell /> : <BellOff />}{chat.muted ? "Unmute" : "Mute"}</Button>} />
        </div>
        {details.length > 0 ? (
          <Section title="Details">
            <List items={details} />
          </Section>
        ) : null}
        {members.length > 0 ? (
          <Section title="Members" description={`${members.length} members.`}>
            <List items={members} />
          </Section>
        ) : null}
        <Section title="Shared media" description={chat.media?.length ? `${chat.media.length} ${chat.media.length === 1 ? "photo" : "photos"}.` : undefined}>
          {chat.media?.length ? (
            <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-xl">
              {/* Hue tiles stand in for photos; swap for your media URLs. */}
              {chat.media.map((h) => (
                <div key={h} className="aspect-square" style={{ backgroundImage: `linear-gradient(135deg, oklch(0.8 0.1 ${h}), oklch(0.62 0.15 ${h + 50}))` }} />
              ))}
            </div>
          ) : (
            <EmptyState icons={[ImageIcon]} title="No shared media" description="Photos sent in this chat appear here." />
          )}
        </Section>
      </div>
    </>
  );
}
