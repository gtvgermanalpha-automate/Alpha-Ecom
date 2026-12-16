import type { ReactNode } from "react";

const ACCENT = "#13c4c9";
const ASTER = "#9bacd8";
const HALF = 38; // half-width of each isometric bar

/** Extruded bars rising left to right along the isometric axis (drawn back to front). */
const BARS = [
  { cx: 426, base: 282, h: 190, top: "url(#grw-top-accent)", left: "url(#grw-face-accent)", right: "#062836" },
  { cx: 334, base: 328, h: 140, top: "#e7ecf6", left: ASTER, right: "#5b6fa6" },
  { cx: 242, base: 374, h: 100, top: "#cdd7ec", left: ASTER, right: "#5b6fa6" },
  { cx: 150, base: 420, h: 60, top: "#b4c1e2", left: "#5b6fa6", right: "#0f6570" },
];

/** Tapered motion trails sweeping upward — start as a point, widen toward the tip. */
const TRAILS = [
  { d: "M10 400 C200 390 400 280 610 40 L620 72 C420 300 210 400 10 400 Z", fill: "url(#grw-trail-accent)", opacity: 0.9 },
  { d: "M40 330 C180 320 330 220 470 30 L482 46 C345 235 190 328 40 330 Z", fill: "url(#grw-trail-aster)", opacity: 0.6 },
  { d: "M120 470 C320 460 500 380 630 220 L636 244 C510 395 325 468 120 470 Z", fill: "url(#grw-trail-aster)", opacity: 0.4 },
];

const GLYPH = { stroke: "#ffffff", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Connected commerce nodes: storefront, parcel, globe, cart. */
const NODES: { x: number; y: number; float?: string; glyph: ReactNode }[] = [
  {
    x: 84,
    y: 248,
    glyph: <path {...GLYPH} d="M-11 -3 L-9 -10 H9 L11 -3 Z M-9 -3 V10 H9 V-3 M-3 10 V3 H3 V10" />,
  },
  {
    x: 196,
    y: 132,
    float: "animate-float-slow",
    glyph: <path {...GLYPH} d="M0 -11 L10 -6 V6 L0 11 L-10 6 V-6 Z M-10 -6 L0 -1 L10 -6 M0 -1 V11" />,
  },
  {
    x: 322,
    y: 58,
    glyph: (
      <g {...GLYPH}>
        <circle r="10" />
        <ellipse rx="4.5" ry="10" />
        <path d="M-10 0 H10" />
      </g>
    ),
  },
  {
    x: 566,
    y: 156,
    float: "animate-float",
    glyph: (
      <g {...GLYPH}>
        <path d="M-12 -9 H-8 L-5 4 H7 L10 -5 H-7" />
        <circle cx="-3" cy="9" r="1.5" fill="#ffffff" />
        <circle cx="6" cy="9" r="1.5" fill="#ffffff" />
      </g>
    ),
  },
];

/** Thin links between the nodes plus small satellite endpoints. */
const LINKS = "M84 248 L196 132 L322 58 L566 156 L594 304 M84 248 L48 338 M196 132 L132 60";
const SATELLITES = [
  { cx: 594, cy: 304, r: 5, fill: ACCENT },
  { cx: 48, cy: 338, r: 4, fill: ASTER },
  { cx: 132, cy: 60, r: 4, fill: ASTER },
  { cx: 259, cy: 95, r: 3, fill: "#ffffff" },
  { cx: 505, cy: 131.5, r: 3, fill: "#ffffff" },
];

const pts = (p: number[][]) => p.map((xy) => xy.join(",")).join(" ");

export function GrowthVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      className={className}
      role="img"
      aria-label="Brand growth illustration: isometric bars rising from left to right on a platform, with upward motion trails and connected storefront, parcel, globe and cart icons representing marketplace expansion"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Marketplace expansion and digital growth illustration</title>
      <defs>
        <linearGradient id="grw-trail-accent" x1="10" y1="400" x2="620" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#062836" stopOpacity="0" />
          <stop offset="0.55" stopColor="#0a5e67" stopOpacity="0.75" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id="grw-trail-aster" x1="40" y1="440" x2="620" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9bacd8" stopOpacity="0" />
          <stop offset="0.6" stopColor="#5b6fa6" stopOpacity="0.8" />
          <stop offset="1" stopColor="#cdd7ec" />
        </linearGradient>
        <linearGradient id="grw-top-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7eeff0" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        {/* Front face of the tallest bar: petrol at the foot rising to cyan */}
        <linearGradient id="grw-face-accent" x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor="#062836" />
          <stop offset="0.55" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id="grw-slab-top" x1="56" y1="420" x2="544" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#083a46" />
          <stop offset="1" stopColor="#0b4b56" />
        </linearGradient>
        <radialGradient id="grw-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#13c4c9" stopOpacity="0.45" />
          <stop offset="1" stopColor="#13c4c9" stopOpacity="0" />
        </radialGradient>
        <filter id="grw-shadow" x="-40%" y="-40%" width="180%" height="190%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#0b0b2e" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Backdrop rings and glow behind the tallest bar */}
      <circle cx="426" cy="150" r="150" fill="url(#grw-glow)" />
      <circle cx="320" cy="250" r="214" stroke={ASTER} strokeOpacity="0.16" strokeWidth="1.5" />
      <circle cx="320" cy="250" r="150" stroke={ASTER} strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />

      {TRAILS.map((t) => (
        <path key={t.d} d={t.d} fill={t.fill} opacity={t.opacity} />
      ))}

      {/* Network links sit behind the bars for depth */}
      <path d={LINKS} stroke={ASTER} strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 7" />
      {SATELLITES.map((s) => (
        <circle key={`${s.cx}-${s.cy}`} {...s} />
      ))}

      {/* Isometric platform */}
      <polygon points="56,401 150,448 150,464 56,417" fill="#15153f" />
      <polygon points="150,448 544,251 544,267 150,464" fill="#0b0b2e" />
      <polygon points="56,401 150,448 544,251 450,204" fill="url(#grw-slab-top)" />
      <path d="M56 401 L150 448 L544 251 L450 204 Z M56 401 V417 L150 464 L544 267 V251 M150 448 V464" stroke={ASTER} strokeOpacity="0.4" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Extruded bars: lit top, mid left face, dark right face */}
      {BARS.map(({ cx, base, h, top, left, right }) => {
        const ty = base - h;
        const k = HALF / 2;
        return (
          <g key={cx}>
            <polygon points={pts([[cx - HALF, ty - k], [cx, ty], [cx, base], [cx - HALF, base - k]])} fill={left} />
            <polygon points={pts([[cx, ty], [cx + HALF, ty - k], [cx + HALF, base - k], [cx, base]])} fill={right} />
            <polygon points={pts([[cx, ty], [cx + HALF, ty - k], [cx, ty - HALF], [cx - HALF, ty - k]])} fill={top} />
          </g>
        );
      })}

      {/* Upward marker above the leading bar */}
      <path d="M426 44 V14 M414 26 L426 14 L438 26" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Commerce nodes */}
      {NODES.map(({ x, y, float, glyph }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <g
            className={float}
            style={float ? { transformBox: "fill-box", transformOrigin: "center" } : undefined}
            filter="url(#grw-shadow)"
          >
            <circle r="24" fill="#15153f" stroke={ASTER} strokeWidth="1.5" />
            {glyph}
          </g>
        </g>
      ))}
    </svg>
  );
}
