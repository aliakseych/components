import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/kit/tactile-button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export type ConfirmDialogProps = {
  /** The trigger button. */
  trigger: ReactNode;
  /** Names the action, such as "Delete project". */
  title: string;
  /** The exact consequence, such as "This permanently deletes 12 tasks. You can't undo this." */
  consequence: string;
  /** Label of the confirm button; repeat the verb, such as "Delete project". */
  confirmLabel: string;
  onConfirm: () => void;
  /** If set, an undo toast with this message follows confirm. Requires a sonner Toaster in the app. */
  undo?: { message: string; onUndo: () => void };
};

export function ConfirmDialog({ trigger, title, consequence, confirmLabel, onConfirm, undo }: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{consequence}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              onConfirm();
              setOpen(false);
              if (undo) toast(undo.message, { action: { label: "Undo", onClick: undo.onUndo } });
            }}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
