"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export function Section({
  children,
  className,
  innerClassName,
  ...props
}: SectionProps) {
  return (
    <section className={cn("section relative overflow-hidden", className)} {...props}>
      <div className={cn("section-inner relative z-10", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "mb-12 md:mb-14",
        isCentered ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "eyebrow mb-3",
            isCentered && "justify-center",
            isDark ? "text-pale-blue" : "text-blue-accent"
          )}
        >
          <span
            className={cn(
              "inline-block w-1.5 h-1.5 rounded-full",
              isDark ? "bg-pale-blue" : "bg-blue-accent"
            )}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-[2.65rem] font-heading font-bold leading-[1.15] tracking-tight mb-4",
          isDark ? "text-white" : "text-navy-deep"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed",
            isCentered && "mx-auto",
            isDark ? "text-slate-300" : "text-text-secondary"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
