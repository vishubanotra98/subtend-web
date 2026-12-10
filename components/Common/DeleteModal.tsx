"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Spinner } from "../ui/Spinner/spinner";

interface ModalTypes {
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  subHeading?: string;
  modalWidth?: string;
  bodyText?: string;
  handlerButtonText?: string;
  deleteHandler: () => void;
  disabledText: string;
  spin: boolean;
}

export function NewDeleteModal({
  open,
  setOpen,
  title,
  bodyText,
  subHeading,
  modalWidth = "440px",
  handlerButtonText,
  deleteHandler,
  disabledText = "Deleting",
  spin = false,
}: ModalTypes) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        style={{ maxWidth: modalWidth, width: "calc(100vw - 2rem)" }}
        className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden"
      >
        <DialogHeader className="gap-1 pr-8">
          <DialogTitle className="text-lg font-semibold tracking-tight text-primary">
            {title}
          </DialogTitle>
          {subHeading && <DialogDescription>{subHeading}</DialogDescription>}
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto py-1">
          {bodyText && (
            <p className="text-sm leading-6 text-secondary">{bodyText}</p>
          )}
        </div>

        <div className="mt-2 flex items-center justify-end gap-2 border-t border-default pt-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setOpen(false)}
            className="min-w-20"
          >
            Cancel
          </Button>

          <Button
            variant="delete"
            size="sm"
            onClick={deleteHandler}
            className="min-w-24"
            disabled={spin}
          >
            {spin && <Spinner color="#ffffff" />}
            {spin ? disabledText : handlerButtonText}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
