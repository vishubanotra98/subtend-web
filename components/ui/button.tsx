import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-medium transition-all duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:scale-100 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm hover:bg-[var(--primary-hover)] hover:shadow active:bg-[var(--primary-active)] cursor-pointer",

        secondary:
          "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--secondary)] hover:border-[var(--ring)] cursor-pointer",

        outline:
          "border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer",

        ghost:
          "bg-transparent text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer",

        destructive:
          "bg-destructive text-white shadow-sm hover:bg-destructive/90 hover:shadow cursor-pointer",

        delete:
          "bg-destructive text-white shadow-sm hover:bg-destructive/90 hover:shadow cursor-pointer",

        soft: "shrink-0 border border-brand/20 bg-brand/5 text-brand hover:border-brand/40 hover:bg-brand/10 cursor-pointer",
      },

      size: {
        default: "h-9 px-3.5",
        sm: "h-8 px-3 text-[11px]",
        lg: "h-10 px-4 text-sm",
        icon: "size-8 p-0",
        toolbar: "h-8 px-2.5 text-[11px]",
      },

      iconAnimation: {
        none: "",
        spin: "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out hover:[&_svg]:rotate-90",
        flip: "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out hover:[&_svg]:rotate-180",
        tilt: "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out hover:[&_svg]:-rotate-12",
        scale:
          "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out hover:[&_svg]:scale-117",
        "spin-ccw":
          "[&_svg]:transition-transform [&_svg]:duration-300 [&_svg]:ease-out hover:[&_svg]:-rotate-180",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
      iconAnimation: "none",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  iconAnimation = "none",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size, iconAnimation, className }),
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
