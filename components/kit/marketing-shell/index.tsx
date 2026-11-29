import type { ReactNode } from "react";
import { Button } from "@/components/kit/tactile-button";
import { cn } from "@/lib/utils";

export type MarketingShellProps = {
  brand: ReactNode;
  links?: { label: string; href: string }[];
  /** The single brand-coloured call to action in the nav. */
  cta: { label: string; href: string };
  footerLinks?: { label: string; href: string }[];
  /** Footer fine print, such as a copyright line. */
  footerNote?: string;
  children: ReactNode;
  className?: string;
};

export function MarketingShell({ brand, links = [], cta, footerLinks = [], footerNote, children, className }: MarketingShellProps) {
  return (
    <div className={cn("flex min-h-svh flex-col bg-background text-foreground", className)}>
      <header className="sticky top-3 z-10 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-5xl">
        <nav aria-label="Main" className="flex h-14 items-center gap-6 rounded-2xl border bg-background/80 px-4 shadow-sm backdrop-blur">
          <a href="/" className="flex items-center gap-2 text-sm font-semibold">
            {brand}
          </a>
          <div className="ml-auto hidden items-center gap-5 sm:flex">
            {links.map((l) => (
              <a key={l.href + l.label} href={l.href} className="text-sm text-muted-foreground transition-colors duration-fast ease-out hover:text-foreground">
                {l.label}
              </a>
            ))}
          </div>
          <Button asChild size="sm" className="ml-auto sm:ml-0">
            <a href={cta.href}>{cta.label}</a>
          </Button>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 text-center">{children}</main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{footerNote}</p>
          <div className="flex gap-5">
            {footerLinks.map((l) => (
              <a key={l.href + l.label} href={l.href} className="hover:text-foreground">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
