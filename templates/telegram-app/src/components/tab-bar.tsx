import { MessageCircle, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Chats", Icon: MessageCircle },
  { href: "/settings", label: "Settings", Icon: Settings },
] as const;

/** Bottom navigation for the two root screens. Unread shows only when there is something unread. */
export function TabBar({ path, unread }: { path: string; unread: number }) {
  return (
    <nav aria-label="Main" className="flex h-14 shrink-0 border-t bg-background">
      {tabs.map(({ href, label, Icon }) => {
        const active = path === href;
        return (
          <a
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 text-sm font-medium transition-colors duration-fast ease-out focus-visible:bg-muted focus-visible:outline-none",
              active ? "text-brand" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
            {href === "/" && unread > 0 ? <span className="rounded-full bg-brand px-1.5 text-xs text-brand-foreground tabular-nums">{unread}</span> : null}
          </a>
        );
      })}
    </nav>
  );
}
