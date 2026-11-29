import { FolderKanban } from "lucide-react";
import { PageHeader } from "@/components/kit/page-header";
import { MarketingShell } from "../index";

export default function Demo() {
  return (
    <MarketingShell
      brand={<><FolderKanban className="size-4" aria-hidden /> Northwind</>}
      links={[{ label: "Features", href: "#" }, { label: "Pricing", href: "#" }, { label: "Docs", href: "#" }]}
      cta={{ label: "Get started", href: "#" }}
      footerLinks={[{ label: "Privacy", href: "#" }, { label: "Terms", href: "#" }]}
      footerNote="Northwind. All rights reserved."
    >
      <PageHeader variant="centered" title="Plan work without the noise" description="Track projects and tasks with your team in one calm place." />
    </MarketingShell>
  );
}
