import { Plus } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { PageHeader } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <PageHeader
        title="Projects"
        description="Everything your team is working on, in one place."
        action={
          <Button>
            <Plus /> New project
          </Button>
        }
        secondaryAction={<Button variant="secondary">Import</Button>}
      />
    </div>
  );
}
