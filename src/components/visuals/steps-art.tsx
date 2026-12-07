import { cn } from "@/lib/utils";

/**
 * Large stepped blocks that fill the right side of inner-page banners: three
 * extruded slabs rising towards the top-right, lit from above, drawn in tones
 * of the banner's own colour. Decorative only.
 */
export function StepsArt({ className }: { className?: string }) {
  // Each slab: a lit top face and a darker front face, offset up and to the right.
  const slabs = [
    { x: 0, y: 470, w: 760, depth: 300 },
    { x: 230, y: 300, w: 760, depth: 300 },
    { x: 460, y: 130, w: 760, depth: 300 },
  ];
  const skew = 150; // how far the top face leans to the right

  return (
    <svg
      viewBox="0 0 1000 700"
      preserveAspectRatio="xMaxYMid slice"
      className={cn("block size-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="steps-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f5489" />
          <stop offset="0.55" stopColor="#2a2a78" />
          <stop offset="1" stopColor="#1d1d5e" />
        </linearGradient>
        <linearGradient id="steps-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1d5e" />
          <stop offset="1" stopColor="#111144" />
        </linearGradient>
        <linearGradient id="steps-edge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.4" stopColor="#9bacd8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {slabs.map((s, i) => (
        <g key={i}>
          {/* front face */}
          <path d={`M${s.x} ${s.y} H${s.x + s.w} V${s.y + s.depth} H${s.x} Z`} fill="url(#steps-front)" />
          {/* top face */}
          <path
            d={`M${s.x} ${s.y} L${s.x + skew} ${s.y - 96} H${s.x + s.w + skew} L${s.x + s.w} ${s.y} Z`}
            fill="url(#steps-top)"
          />
          {/* lit front edge */}
          <path d={`M${s.x} ${s.y} H${s.x + s.w}`} stroke="url(#steps-edge)" strokeWidth="3" />
        </g>
      ))}
    </svg>
  );
}
