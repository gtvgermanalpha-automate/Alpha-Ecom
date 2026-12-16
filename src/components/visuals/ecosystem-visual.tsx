import type { ReactNode } from "react";

const NAVY = "#111144";
const ACCENT = "#13c4c9";
const ASTER = "#9bacd8";

/** Broad flowing bands — closed cubic-bezier shapes, drawn back to front. */
const RIBBONS = [
  { d: "M150 30 C330 90 470 40 620 110 L620 142 C470 82 330 132 150 64 Z", fill: "url(#eco-rib-deep)", opacity: 0.75 },
  { d: "M20 430 C160 300 300 470 620 190 L620 262 C320 540 180 380 20 500 Z", fill: "url(#eco-rib-aster)", opacity: 0.9 },
  { d: "M60 120 C220 60 330 300 630 330 L630 392 C310 370 210 140 60 176 Z", fill: "url(#eco-rib-accent)", opacity: 0.95 },
  { d: "M40 300 C200 520 420 520 610 420 L610 470 C400 580 180 560 40 360 Z", fill: "url(#eco-rib-pale)", opacity: 0.55 },
];

/** Small accent dots scattered around the composition. */
const DOTS = [
  { cx: 226, cy: 96, r: 4, fill: ACCENT },
  { cx: 590, cy: 236, r: 5, fill: ACCENT },
  { cx: 36, cy: 214, r: 3, fill: ASTER },
  { cx: 512, cy: 508, r: 4, fill: ASTER },
  { cx: 268, cy: 438, r: 3, fill: "#ffffff" },
];

const STAR = "M0 -8 L2.4 -2.6 L8 -2.2 L3.6 1.6 L5 7.2 L0 4.2 L-5 7.2 L-3.6 1.6 L-8 -2.2 L-2.4 -2.6 Z";
const FLOAT_STYLE = { transformBox: "fill-box", transformOrigin: "center" } as const;

function Card({ x, y, rotate, float, children }: { x: number; y: number; rotate: number; float?: string; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g className={float} style={float ? FLOAT_STYLE : undefined} filter="url(#eco-shadow)">
        {children}
      </g>
    </g>
  );
}

export function EcosystemVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      className={className}
      role="img"
      aria-label="Abstract e-commerce ecosystem: flowing navy, blue and cyan ribbons weaving between floating marketplace interface cards for a product listing, an order, customer reviews, search and a shopping cart"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Connected marketplace ecosystem illustration</title>
      <defs>
        {/* The brand's petrol-to-cyan gradient, rising toward the upper right */}
        <linearGradient id="eco-accent" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#062836" />
          <stop offset="0.55" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id="eco-rib-deep" x1="150" y1="30" x2="620" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0b4b56" stopOpacity="0" />
          <stop offset="0.45" stopColor="#0f6570" />
          <stop offset="1" stopColor="#5b6fa6" />
        </linearGradient>
        <linearGradient id="eco-rib-aster" x1="20" y1="470" x2="620" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0b4b56" />
          <stop offset="0.5" stopColor="#5b6fa6" />
          <stop offset="1" stopColor="#b4c1e2" />
        </linearGradient>
        <linearGradient id="eco-rib-accent" x1="60" y1="130" x2="630" y2="370" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#062836" stopOpacity="0.2" />
          <stop offset="0.45" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <linearGradient id="eco-rib-pale" x1="40" y1="320" x2="610" y2="450" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9bacd8" stopOpacity="0.1" />
          <stop offset="0.6" stopColor="#cdd7ec" />
          <stop offset="1" stopColor="#e7ecf6" />
        </linearGradient>
        <linearGradient id="eco-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b4b56" />
          <stop offset="1" stopColor="#15153f" />
        </linearGradient>
        <linearGradient id="eco-image" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e7ecf6" />
          <stop offset="1" stopColor="#cdd7ec" />
        </linearGradient>
        <filter id="eco-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#0b0b2e" floodOpacity="0.45" />
        </filter>
        <clipPath id="eco-image-clip">
          <rect x="14" y="14" width="162" height="104" rx="12" />
        </clipPath>
      </defs>

      {/* Layered geometric backdrop */}
      <circle cx="350" cy="276" r="232" stroke={ASTER} strokeOpacity="0.22" strokeWidth="1.5" />
      <circle cx="350" cy="276" r="176" stroke={ASTER} strokeOpacity="0.14" strokeWidth="1.5" strokeDasharray="2 10" strokeLinecap="round" />
      <rect x="214" y="108" width="280" height="300" rx="36" transform="rotate(12 354 258)" fill="url(#eco-plate)" opacity="0.8" />
      <rect x="250" y="140" width="280" height="300" rx="36" transform="rotate(-8 390 290)" stroke={ASTER} strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="578" cy="168" r="30" fill="#083a46" stroke={ACCENT} strokeOpacity="0.7" strokeWidth="1.5" />

      {RIBBONS.map((r) => (
        <path key={r.d} d={r.d} fill={r.fill} opacity={r.opacity} />
      ))}
      {DOTS.map((dot) => (
        <circle key={`${dot.cx}-${dot.cy}`} {...dot} />
      ))}

      {/* Search bar */}
      <Card x={296} y={66} rotate={-3}>
        <rect width="236" height="46" rx="23" fill="#ffffff" stroke={NAVY} strokeOpacity="0.12" strokeWidth="1.5" />
        <circle cx="27" cy="22" r="7" stroke="#0f6570" strokeWidth="2" />
        <path d="M32 27 L37 32" stroke="#0f6570" strokeWidth="2" strokeLinecap="round" />
        <rect x="50" y="18" width="92" height="10" rx="5" fill="#cdd7ec" />
        <circle cx="213" cy="23" r="15" fill="url(#eco-accent)" />
        <path d="M207 23 H219 M214 18 L219 23 L214 28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Card>

      {/* Order card with status chip */}
      <Card x={44} y={232} rotate={4}>
        <rect width="172" height="98" rx="16" fill="#f2f5fb" stroke={NAVY} strokeOpacity="0.12" strokeWidth="1.5" />
        <rect x="14" y="14" width="40" height="40" rx="10" fill="#e7ecf6" />
        <path d="M34 23 L44 28 V40 L34 45 L24 40 V28 Z M24 28 L34 33 L44 28 M34 33 V45" stroke="#0f6570" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="64" y="18" width="84" height="10" rx="5" fill={NAVY} />
        <rect x="64" y="36" width="56" height="8" rx="4" fill="#b4c1e2" />
        <rect x="14" y="66" width="74" height="20" rx="10" fill="#c4f5f6" />
        <circle cx="26" cy="76" r="4" fill={ACCENT} />
        <rect x="36" y="72" width="40" height="8" rx="4" fill="#0a7c84" />
        <rect x="122" y="72" width="36" height="8" rx="4" fill="#cdd7ec" />
      </Card>

      {/* Product listing card */}
      <Card x={250} y={156} rotate={-5} float="animate-float-slow">
        <rect width="190" height="226" rx="18" fill="#ffffff" stroke={NAVY} strokeOpacity="0.12" strokeWidth="1.5" />
        <rect x="14" y="14" width="162" height="104" rx="12" fill="url(#eco-image)" />
        <g clipPath="url(#eco-image-clip)">
          <circle cx="140" cy="44" r="16" fill="#c4f5f6" />
          <path d="M14 118 L62 64 L96 98 L122 76 L176 118 Z" fill={ASTER} />
          <path d="M14 118 L62 64 L84 118 Z" fill="#5b6fa6" />
        </g>
        <rect x="14" y="132" width="116" height="10" rx="5" fill={NAVY} />
        <rect x="14" y="150" width="78" height="8" rx="4" fill="#b4c1e2" />
        <rect x="14" y="180" width="68" height="30" rx="15" fill="url(#eco-accent)" />
        <rect x="28" y="191" width="40" height="8" rx="4" fill="#ffffff" />
        <circle cx="160" cy="195" r="15" fill={NAVY} />
        <path d="M154 195 H166 M160 189 V201" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      </Card>

      {/* Star rating / reviews card */}
      <Card x={470} y={322} rotate={6} float="animate-float">
        <rect width="148" height="80" rx="16" fill="#ffffff" stroke={NAVY} strokeOpacity="0.12" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={STAR} transform={`translate(${26 + i * 22} 26)`} fill={i < 4 ? ACCENT : "#cdd7ec"} />
        ))}
        <rect x="16" y="46" width="100" height="8" rx="4" fill="#b4c1e2" />
        <rect x="16" y="60" width="64" height="8" rx="4" fill="#e7ecf6" />
      </Card>

      {/* Cart / checkout chip */}
      <Card x={104} y={430} rotate={-6}>
        <rect width="138" height="54" rx="27" fill="#f2f5fb" stroke={NAVY} strokeOpacity="0.12" strokeWidth="1.5" />
        <circle cx="28" cy="27" r="18" fill={NAVY} />
        <path d="M18 19 H21 L24 30 H34 L36.5 23 H22" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25.5" cy="34.5" r="1.5" fill={ACCENT} />
        <circle cx="33" cy="34.5" r="1.5" fill={ACCENT} />
        <rect x="56" y="16" width="62" height="10" rx="5" fill={NAVY} />
        <rect x="56" y="32" width="40" height="8" rx="4" fill="#b4c1e2" />
      </Card>
    </svg>
  );
}
