import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Infinite, CSS-driven marquee. Duplicates its children once so the loop is
 * seamless; pauses on hover. Honors prefers-reduced-motion via globals.css.
 */
export function Marquee({
  children,
  reverse = false,
  className,
  itemClassName,
  pauseOnHover = true,
  fade = true,
  duration,
}: {
  /** Fade the strip out at both edges. */
  fade?: boolean;
  /** Seconds for one full loop (default 32). */
  duration?: number;
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group relative overflow-hidden", fade && "mask-fade-x", className)}>
      <div
        className={cn(
          // No gap here: each copy carries its own trailing space, so the loop point is seamless.
          "flex w-max items-center",
          reverse ? "animate-marquee-rev" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={duration ? { animationDuration: `${duration}s` } : undefined}
      >
        <div className={cn("flex shrink-0 items-center gap-12 pr-12", itemClassName)} aria-hidden={false}>
          {children}
        </div>
        <div className={cn("flex shrink-0 items-center gap-12 pr-12", itemClassName)} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
