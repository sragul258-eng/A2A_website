"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        solid:
          "bg-navy-deep text-white hover:bg-navy shadow-soft active:scale-[0.98]",
        glass:
          "bg-white/80 border border-border text-navy-deep hover:bg-white hover:shadow-glass active:scale-[0.98]",
        outline:
          "border border-border bg-transparent text-navy-deep hover:bg-navy-deep hover:text-white active:scale-[0.98]",
        ghost:
          "bg-transparent text-text-secondary hover:bg-bg-soft hover:text-navy-deep active:scale-[0.98]",
      },
      size: {
        sm: "h-9 px-3 gap-2",
        md: "h-11 px-5 gap-2",
        lg: "h-12 px-8 gap-3 text-base",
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
