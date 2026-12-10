"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

interface ModalTypes {
  open: boolean;
  setOpen: (open: boolean) => void;
  buttonInnerText: React.ReactNode;
  buttonClassName?: string;
  title: string;
  body: React.ReactNode;
  buttonVariant?:
    "default" | "secondary" | "outline" | "ghost" | "destructive" | "soft";
  buttonSize?: "lg" | "default" | "sm" | "icon";
  subHeading?: string;
  modalWidth?: string;
  iconAnimate?: "none" | "spin" | "tilt" | "flip" | "scale" | "spin-ccw";
}

export function Modal({
  open,
  setOpen,
  buttonInnerText,
  buttonClassName = "",
  title,
  body,
  buttonSize,
  buttonVariant = "soft",
  subHeading,
  modalWidth = "560px",
  iconAnimate = "none",
}: ModalTypes) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className={buttonClassName}
          variant={buttonVariant}
          size={buttonSize ?? "sm"}
          iconAnimation={iconAnimate}
        >
          {buttonInnerText}
        </Button>
      </DialogTrigger>

      <DialogContent
        style={{ maxWidth: modalWidth, width: "calc(100vw - 2rem)" }}
        className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden"
      >
        <DialogHeader className="gap-1 pr-8">
          <DialogTitle className="text-lg font-semibold tracking-tight text-primary">
            {title}
          </DialogTitle>
          {subHeading && (
            <DialogDescription>{subHeading}</DialogDescription>
          )}
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto">{body}</div>
      </DialogContent>
    </Dialog>
  );
}
