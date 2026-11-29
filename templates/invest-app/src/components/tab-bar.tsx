"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "Главная", icon: House },
  { href: "/deals", label: "Сделки", icon: LayoutGrid },
  { href: "/account", label: "Счёт", icon: Wallet },
];

export function TabBar() {
  const pathname = usePathname();
  if (["/login", "/register", "/onboarding", "/offline"].includes(pathname)) return null;
  return (
    <nav aria-label="Навигация" className="fixed inset-x-0 bottom-0 z-40 mx-auto flex h-16 max-w-md items-stretch border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = href === "/"
          ? pathname === "/" || pathname.startsWith("/pools") || pathname.startsWith("/portfolio")
          : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn("flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors", active ? "text-brand" : "text-muted-foreground")}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
