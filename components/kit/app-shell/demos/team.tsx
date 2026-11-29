import { Button } from "@/components/kit/tactile-button";
import { BarChart3, Calculator, Shapes, CreditCard, FolderKanban, Home, Settings, Users } from "lucide-react";
import { PageHeader } from "@/components/kit/page-header";
import { Section } from "@/components/kit/section";
import { List } from "@/components/kit/list-row";
import { BadgeStatus } from "@/components/kit/badge-status";
import { AppShell } from "../index";

export default function Demo() {
  return (
    <div className="relative h-svh w-full overflow-hidden [transform:translateZ(0)]">
      <AppShell
        brand={<><FolderKanban className="size-4" aria-hidden /> Northwind team</>}
        nav={[
          { items: [{ label: "Home", href: "#", icon: Home, active: true }, { label: "Projects", href: "#", icon: FolderKanban }] },
          { label: "Platform", items: [{ label: "Reports", href: "#", icon: BarChart3 }, { label: "Members", href: "#", icon: Users }, { label: "Billing", href: "#", icon: CreditCard }, { label: "Settings", href: "#", icon: Settings }] },
        ]}
        profile={{ name: "Sam Rivera", email: "sam@example.com", avatar: "https://i.pravatar.cc/64?img=12", plan: "Team" }}
        headerActions={
          <>
            <Button variant="secondary" size="sm"><Shapes /> Reference</Button>
            <Button size="sm"><Calculator /> Calculator</Button>
          </>
        }
      >
        <div className="space-y-8">
          <PageHeader variant="band" title="Good afternoon" description="What needs your attention today." action={<Button>Start reviewing</Button>} />
          <Section title="Recent projects">
            <List items={[
              { id: "1", title: "Northwind", meta: "Updated 2 hours ago", href: "#", trailing: <BadgeStatus status="active" /> },
              { id: "2", title: "Harbor redesign", meta: "Updated yesterday", href: "#", trailing: <BadgeStatus status="pending" /> },
            ]} />
          </Section>
        </div>
      </AppShell>
    </div>
  );
}
