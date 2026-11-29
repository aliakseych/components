import { Button } from "@/components/kit/tactile-button";
import { Trash2 } from "lucide-react";
import { Toaster } from "sonner";
import { ConfirmDialog } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <ConfirmDialog
        trigger={
          <Button variant="secondary">
            <Trash2 /> Delete project
          </Button>
        }
        title="Delete Northwind?"
        consequence="This permanently deletes the project and its 12 tasks. You can't undo this."
        confirmLabel="Delete project"
        onConfirm={() => {}}
        undo={{ message: "Project deleted", onUndo: () => {} }}
      />
      <Toaster />
    </div>
  );
}
