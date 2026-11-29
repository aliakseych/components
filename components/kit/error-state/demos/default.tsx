import { Button } from "@/components/kit/tactile-button";
import { RotateCw } from "lucide-react";
import { ErrorState } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <ErrorState
        title="Couldn't load projects"
        description="Check your connection and try again."
        action={
          <Button variant="secondary">
            <RotateCw /> Try again
          </Button>
        }
      />
    </div>
  );
}
