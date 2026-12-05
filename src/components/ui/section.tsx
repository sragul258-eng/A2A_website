"use client";

import * as React from "react";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  className?: string;
}

export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section className={`section relative ${className}`} {...props}>
      <div className="section-inner">{children}</div>
    </section>
  );
}

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={`section-header ${className}`}>
      {eyebrow && <span className="eyebrow mb-3 block">{eyebrow}</span>}
      <h2 className="mb-3">{title}</h2>
      {description && <p className="text-lg">{description}</p>}
    </div>
  );
}
