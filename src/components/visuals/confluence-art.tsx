import { cn } from "@/lib/utils";

// Three streams (marketing, website, store) that meet and leave as one rising line.
const STREAMS = [
  "M-20 470 C 260 470, 420 430, 640 380 S 900 330, 980 318",
  "M-20 330 C 240 330, 460 352, 660 344 S 900 324, 980 318",
  "M-20 170 C 220 170, 430 250, 640 300 S 900 320, 980 318",
];
const RISE = "M980 318 C 1120 298, 1240 226, 1320 130 S 1420 -10, 1460 -40";

/** Decorative: the three services flowing together into growth. Drawn for dark grounds. */
export function ConfluenceArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 560"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      aria-hidden
      className={cn("pointer-events-none", className)}
    >
      {STREAMS.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="#1cdee1" strokeOpacity={0.16 + i * 0.04} strokeWidth="1.5" />
          <path d={d} pathLength={100} className="stream" style={{ animationDelay: `${i * -2.1}s` }} />
        </g>
      ))}
      <path d={RISE} stroke="#1cdee1" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      <path d={RISE} pathLength={100} className="stream stream-main" />
      <circle cx="980" cy="318" r="22" fill="#062836" stroke="#1cdee1" strokeOpacity="0.35" />
      <circle cx="980" cy="318" r="7" fill="#1cdee1" />
    </svg>
  );
}
