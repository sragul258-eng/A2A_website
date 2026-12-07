"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "soft" | "strong" | "tint" | "navy";
  children?: React.ReactNode;
}

export function GlassCard({
  className,
  variant = "soft",
  children,
  ...props
}: GlassCardProps) {
  const variants = {
    soft: "glass-soft",
    strong: "glass",
    tint: "glass-card-tint",
    navy: "glass-navy text-white",
  };

  return (
    <div
      className={cn(
        "rounded-[24px] p-6 transition-all duration-300",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
