"use client";

import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "soft" | "strong";
  children?: React.ReactNode;
}

export function GlassCard({
  className,
  variant = "soft",
  ...props
}: GlassCardProps) {
  const base =
    "rounded-xl p-6 transition-all duration-300 hover:shadow-glass active:scale-[0.99]";
  const variants = {
    soft: "glass-soft border border-border",
    strong: "glass border border-white/40 shadow-lg",
  };

  return (
    <div
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {props.children}
    </div>
  );
}
