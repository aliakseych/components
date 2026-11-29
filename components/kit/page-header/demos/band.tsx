import { ArrowRight, Calculator } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { PageHeader } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <PageHeader
        variant="band"
        title="Good afternoon"
        description="Pick a workspace to get started."
        action={
          <Button>
            Start reviewing <ArrowRight />
          </Button>
        }
        secondaryAction={
          <Button variant="secondary">
            <Calculator /> Calculator
          </Button>
        }
        aside={
          <label className="block text-sm font-medium">
            Workspace
            <select className="mt-1 block h-9 w-full rounded-sm border bg-background px-3 text-sm font-normal">
              <option>Northwind</option>
              <option>Harbor</option>
            </select>
          </label>
        }
      />
    </div>
  );
}
