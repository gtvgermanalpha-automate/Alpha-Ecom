import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Abstract ribbon banner used on service cards and section accents.
 * A saturated habanero field crossed by broad navy, white and warm-tint bands —
 * each `variant` is a different arrangement, so a grid of cards never repeats.
 * Decorative only: hidden from assistive tech.
 */

type Band = { d: string; fill: string; opacity?: number };

// Six band arrangements on a 400 × 220 canvas. Gradients are referenced by key.
const VARIANTS: Band[][] = [
  [
    { d: "M-20 150 C 80 40, 200 40, 420 120 L 420 190 C 220 110, 90 120, -20 220 Z", fill: "aster" },
    { d: "M-20 190 C 110 90, 240 110, 420 170 L 420 230 L -20 230 Z", fill: "light", opacity: 0.9 },
    { d: "M240 -20 C 300 60, 360 90, 420 96 L 420 -20 Z", fill: "deep", opacity: 0.95 },
  ],
  [
    { d: "M180 -20 C 150 70, 250 150, 420 150 L 420 60 C 330 60, 290 20, 290 -20 Z", fill: "aster" },
    { d: "M90 -20 C 60 110, 220 230, 420 220 L 420 150 C 250 150, 150 70, 180 -20 Z", fill: "light", opacity: 0.85 },
    { d: "M-20 120 C 40 150, 70 200, 70 240 L -20 240 Z", fill: "deep", opacity: 0.9 },
  ],
  [
    { d: "M130 -20 L 220 -20 L 420 180 L 420 240 L 360 240 Z", fill: "aster" },
    { d: "M230 -20 L 300 -20 L 420 100 L 420 170 Z", fill: "light", opacity: 0.9 },
    { d: "M20 -20 L 110 -20 L 340 240 L 250 240 Z", fill: "deep", opacity: 0.85 },
  ],
  [
    { d: "M-20 40 C 120 0, 260 60, 420 20 L 420 90 C 270 130, 110 70, -20 110 Z", fill: "light", opacity: 0.9 },
    { d: "M-20 110 C 110 70, 270 130, 420 90 L 420 160 C 260 200, 120 140, -20 180 Z", fill: "aster" },
    { d: "M-20 180 C 120 140, 260 200, 420 160 L 420 200 C 250 236, 130 186, -20 216 Z", fill: "deep", opacity: 0.9 },
  ],
  [
    { d: "M420 240 C 420 110, 320 20, 190 20 L 190 80 C 290 80, 360 150, 360 240 Z", fill: "aster" },
    { d: "M360 240 C 360 150, 290 80, 190 80 L 190 140 C 250 140, 300 190, 300 240 Z", fill: "light", opacity: 0.9 },
    { d: "M300 240 C 300 190, 250 140, 190 140 L 190 190 C 220 190, 244 214, 244 240 Z", fill: "deep", opacity: 0.95 },
  ],
  [
    { d: "M250 -20 C 250 90, 330 150, 420 150 L 420 -20 Z", fill: "aster" },
    { d: "M300 -20 C 300 60, 350 100, 420 100 L 420 -20 Z", fill: "light", opacity: 0.9 },
    { d: "M-20 240 C 60 240, 150 190, 180 100 L 240 120 C 210 210, 130 250, -20 290 Z", fill: "deep", opacity: 0.85 },
  ],
];

export function RibbonArt({
  variant = 0,
  className,
  animated = false,
  soft = false,
}: {
  variant?: number;
  className?: string;
  /** Pale bands become a faint tint, so the gradient carries the picture and text over it stays readable. */
  soft?: boolean;
  /** Slow drift on the bands (disabled automatically for reduced motion). */
  animated?: boolean;
}) {
  const v = ((variant % VARIANTS.length) + VARIANTS.length) % VARIANTS.length;
  // Each copy needs gradient names of its own. With shared names the browser resolves them to
  // the first copy in the page, and when that copy is hidden (a closed menu column) every
  // other copy loses its artwork and shows the flat colour behind it.
  const id = `rib-${v}-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block size-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Ground: the brand's petrol-to-cyan gradient, rising toward the upper right */}
        <linearGradient id={`${id}-bg`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#062836" />
          <stop offset="0.55" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id={`${id}-aster`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#0a7c84" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e8fbfc" />
        </linearGradient>
        <linearGradient id={`${id}-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#041d27" />
          <stop offset="1" stopColor="#0b4b56" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={`url(#${id}-bg)`} />
      <g className={animated ? "ribbon-drift" : undefined}>
        {VARIANTS[v].map((band, i) => (
          <path
            key={i}
            d={band.d}
            fill={`url(#${id}-${band.fill})`}
            opacity={(band.opacity ?? 1) * (soft && band.fill === "light" ? 0.22 : 1)}
          />
        ))}
      </g>
    </svg>
  );
}
