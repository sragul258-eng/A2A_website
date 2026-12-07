"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
  wrapperClassName?: string;
}

/**
 * Wrapper around next/image that guarantees a clean visual fallback
 * if an image asset fails to load — never leaving a broken icon or blank box.
 */
export function SafeImage({
  src,
  alt,
  className,
  fallbackLabel,
  wrapperClassName,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary text-white/80 p-6 text-center select-none",
          props.fill ? "absolute inset-0" : "w-full h-full min-h-[180px]",
          wrapperClassName
        )}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 backdrop-blur-md">
          <Cpu className="w-6 h-6 text-pale-blue" />
        </div>
        <span className="text-xs font-medium tracking-wide text-pale-blue/90 max-w-[22ch]">
          {fallbackLabel || alt || "A2A Laptop Shopp"}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={cn("object-cover", className)}
      onError={() => setHasError(true)}
      {...props}
    />
  );
}
