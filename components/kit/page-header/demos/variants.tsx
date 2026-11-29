import { FolderKanban, Plus } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { PageHeader } from "../index";

const cta = (
  <Button>
    <Plus /> New project
  </Button>
);

export default function Demo() {
  return (
    <div className="space-y-10 p-6">
      <PageHeader variant="icon" icon={FolderKanban} title="Projects" description="Everything your team is working on." action={cta} />
      <PageHeader variant="centered" title="Welcome back" description="Pick up where you left off." action={cta} />
    </div>
  );
}
