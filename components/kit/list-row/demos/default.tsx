import { FileText } from "lucide-react";
import { BadgeStatus } from "@/components/kit/badge-status";
import { List } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <List
        items={[
          { id: "1", title: "Quarterly report", meta: "Edited 2 hours ago by Sam", icon: FileText, href: "#", trailing: <BadgeStatus status="draft" /> },
          { id: "2", title: "Onboarding checklist", meta: "Edited yesterday by Priya", icon: FileText, href: "#", trailing: <BadgeStatus status="active" /> },
          { id: "3", title: "Budget 2027", meta: "Edited 3 days ago by Alex", icon: FileText, href: "#", trailing: <BadgeStatus status="archived" /> },
        ]}
      />
    </div>
  );
}
