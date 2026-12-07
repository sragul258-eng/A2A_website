"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-[16px] text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
  {
    variants: {
      variant: {
        solid:
          "bg-navy-deep text-white hover:bg-navy-primary shadow-soft hover:shadow-glass active:scale-[0.98]",
        accent:
          "bg-blue-accent text-white hover:bg-navy-secondary shadow-soft hover:shadow-glass active:scale-[0.98]",
        glass:
          "glass text-navy-deep hover:bg-white/95 hover:shadow-glass active:scale-[0.98]",
        "glass-dark":
          "glass-navy text-white hover:bg-white/15 active:scale-[0.98]",
        outline:
          "border border-border bg-white/70 text-navy-deep hover:bg-pale-blue/70 hover:border-blue-accent/40 active:scale-[0.98]",
        "outline-light":
          "border border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/50 active:scale-[0.98]",
        ghost:
          "bg-transparent text-text-secondary hover:bg-pale-blue/60 hover:text-navy-deep active:scale-[0.98]",
      },
      size: {
        sm: "h-9 px-4 gap-2 text-xs rounded-[12px]",
        md: "h-11 px-6 gap-2 text-sm rounded-[16px]",
        lg: "h-12 px-7 gap-2.5 text-base rounded-[16px]",
        pill: "h-11 px-7 gap-2 text-sm rounded-full",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants, Button };
