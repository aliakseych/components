import { PanelLeft, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/kit/tactile-button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type ShellNavItem = { label: string; href: string; icon: LucideIcon; active?: boolean };
export type ShellNavGroup = { label?: string; items: ShellNavItem[] };

export type ShellProfile = {
  name: string;
  /** Rendered only when given. */
  email?: string;
  /** Image URL. Rendered only when given. */
  avatar?: string;
  /** Plan or role label. Rendered only when given. */
  plan?: string;
};

export type AppShellProps = {
  /** Logo mark and product name, top of the sidebar. */
  brand: ReactNode;
  nav: ShellNavGroup[];
  profile?: ShellProfile;
  /** Sticky 56px header slot: breadcrumbs, search, actions. */
  header?: ReactNode;
  /** Tool buttons at the right end of the header. */
  headerActions?: ReactNode;
  children: ReactNode;
  className?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function SidebarBody({ brand, nav, profile }: Pick<AppShellProps, "brand" | "nav" | "profile">) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-2 px-4 text-sm font-semibold">{brand}</div>
      <nav aria-label="Main" className="flex-1 space-y-5 overflow-y-auto px-2 py-2">
        {nav.map((group, gi) => (
          <div key={group.label ?? gi} className="space-y-0.5">
            {group.label ? <p className="px-2 pb-1 text-xs font-medium text-muted-foreground">{group.label}</p> : null}
            {group.items.map((item) => (
              <a
                key={item.href + item.label}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors duration-fast ease-out",
                  item.active
                    ? "bg-background font-medium text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
                )}
              >
                <item.icon className="size-4 shrink-0" aria-hidden />
                {item.label}
              </a>
            ))}
          </div>
        ))}
      </nav>
      {profile ? (
        <div className="flex shrink-0 items-center gap-3 border-t p-3">
          {profile.avatar ? (
            <Avatar className="size-8">
              <AvatarImage src={profile.avatar} alt="" />
              <AvatarFallback>{initials(profile.name)}</AvatarFallback>
            </Avatar>
          ) : null}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{profile.name}</p>
            {profile.email ? <p className="truncate text-xs text-muted-foreground">{profile.email}</p> : null}
          </div>
          {profile.plan ? (
            <span className="shrink-0 rounded-sm bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">{profile.plan}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function AppShell({ brand, nav, profile, header, headerActions, children, className }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={cn("flex h-svh w-full bg-muted text-foreground", className)}>
      <aside className={cn("hidden w-64 shrink-0 md:block", collapsed && "md:hidden")}>
        <SidebarBody brand={brand} nav={nav} profile={profile} />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 gap-0 bg-muted p-0" onClick={() => setOpen(false)}>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Main navigation</SheetDescription>
          <SidebarBody brand={brand} nav={nav} profile={profile} />
        </SheetContent>
      </Sheet>
      <div className={cn("flex min-w-0 flex-1 flex-col p-0 md:p-2", !collapsed && "md:pl-0")}>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-background md:rounded-2xl md:border md:shadow-sm">
          <div className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3">
            <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open navigation" onClick={() => setOpen(true)}>
              <PanelLeft />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="hidden md:inline-flex"
              aria-label={collapsed ? "Show sidebar" : "Hide sidebar"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((c) => !c)}
            >
              <PanelLeft />
            </Button>
            <span className="h-4 w-px bg-border" aria-hidden />
            <div className="flex min-w-0 flex-1 items-center">{header}</div>
            {headerActions ? <div className="flex shrink-0 items-center gap-2">{headerActions}</div> : null}
          </div>
          <main className="mx-auto w-full max-w-7xl px-3 py-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
