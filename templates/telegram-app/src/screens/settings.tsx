import { Bell, BellOff, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/avatar";
import { EmptyState } from "@/components/kit/empty-state";
import { List } from "@/components/kit/list-row";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { Button } from "@/components/kit/tactile-button";
import { toggleMute, useChats } from "@/lib/store";
import { config } from "@/template.config";

export function Settings() {
  const { me } = config;
  const muted = useChats().filter((c) => c.muted);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const setTheme = (next: boolean) => {
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
  };

  return (
    <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-6">
      <PageHeader title="Settings" description="Your account, appearance and muted chats." />
      <div className="flex items-center gap-4">
        <Avatar hue={me.hue} name={me.name} size={56} />
        <p className="text-base font-semibold">{me.name}</p>
      </div>
      <List
        items={[
          { id: "phone", title: me.phone, meta: "Phone" },
          { id: "handle", title: me.handle, meta: "Username" },
        ]}
      />
      <Section title="Appearance">
        <div className="flex gap-2" role="group" aria-label="Theme">
          <Button variant={dark ? "ghost" : "secondary"} aria-pressed={!dark} onClick={() => setTheme(false)}>
            <Sun />
            Light
          </Button>
          <Button variant={dark ? "secondary" : "ghost"} aria-pressed={dark} onClick={() => setTheme(true)}>
            <Moon />
            Dark
          </Button>
        </div>
      </Section>
      <Section title="Muted chats" description={`${muted.length} muted.`}>
        {muted.length > 0 ? (
          <List
            items={muted.map((c) => ({
              id: c.id,
              title: c.title,
              meta: c.unread > 0 ? `${c.unread} unread` : "No unread messages",
              icon: BellOff,
              trailing: (
                <Button size="sm" variant="secondary" aria-label={`Unmute ${c.title}`} onClick={() => toggleMute(c.id)}>
                  <Bell />
                  Unmute
                </Button>
              ),
            }))}
          />
        ) : (
          <EmptyState icons={[BellOff]} title="No muted chats" description="Chats you mute appear here." />
        )}
      </Section>
    </div>
  );
}
