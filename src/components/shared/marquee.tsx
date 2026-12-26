"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A strip that drifts sideways without end. Its children are laid out twice so the loop is
 * seamless. It stops while pointed at, stands still for visitors who prefer less motion, and
 * has a button to stop it for good (touch screens have nothing to point with).
 */
export function Marquee({
  children,
  className,
  itemClassName,
  duration = 32,
}: {
  /** Seconds for one full loop. */
  duration?: number;
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
}) {
  const [stopped, setStopped] = React.useState(false);
  return (
    <div className={cn("group/marquee flex items-center gap-4", className)}>
      <div className="mask-fade-x min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div
          className="flex w-max animate-marquee items-center group-hover/marquee:[animation-play-state:paused]"
          style={{ animationDuration: `${duration}s`, animationPlayState: stopped ? "paused" : undefined }}
        >
          {/* No gap here: each copy carries its own trailing space, so the loop point is seamless. */}
          <div className={cn("flex shrink-0 items-center gap-12 pr-12", itemClassName)}>{children}</div>
          <div className={cn("flex shrink-0 items-center gap-12 pr-12", itemClassName)} aria-hidden>
            {children}
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setStopped((s) => !s)}
        aria-label={stopped ? "Start the moving bar" : "Stop the moving bar"}
        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-ink-soft transition-colors hover:bg-wash hover:text-ink motion-reduce:hidden"
      >
        {stopped ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
      </button>
    </div>
  );
}
