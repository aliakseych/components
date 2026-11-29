import { ArrowRight, Calculator, Shapes } from "lucide-react";
import { Button } from "../index";

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3 p-6">
      <Button>
        Start reviewing <ArrowRight />
      </Button>
      <Button variant="secondary">
        <Shapes /> Reference
      </Button>
      <Button variant="brand">
        <Calculator /> Calculator
      </Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger">Delete project</Button>
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
