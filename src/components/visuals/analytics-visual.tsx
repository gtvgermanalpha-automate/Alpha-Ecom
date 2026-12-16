const NAVY = "#111144";
const ACCENT = "#13c4c9";
const ACCENT_TINT = "#e8fbfc";
const ACCENT_FILL = "url(#ana-accent)";
const ASTER = "#9bacd8";
const ASTER_MID = "#5b6fa6";
const LINE = "#e7ecf6";
const BORDER = "#cdd7ec";
const SURFACE = "#f2f5fb";
const MUTED = "#5a5a78";
// The sheet the dashboard sits on: light cream with a slightly deeper edge.
const SHEET = "#f5f1ec";
const SHEET_EDGE = "#e2d9ce";

/** Smooth left-to-right curve through evenly spaced points. */
function curve(ys: number[], x0: number, step: number) {
  return ys
    .map((y, i) => {
      const x = x0 + i * step;
      if (i === 0) return `M${x} ${y}`;
      const mid = x - step / 2;
      return `C${mid} ${ys[i - 1]} ${mid} ${y} ${x} ${y}`;
    })
    .join(" ");
}

const polyline = (ys: number[], x0: number, y0: number, step: number) =>
  ys.map((y, i) => `${x0 + i * step},${y0 + y}`).join(" ");

const METRICS = [
  { label: "Sales", value: 76, spark: [16, 12, 14, 8, 10, 4, 6, 0], color: ACCENT },
  { label: "Orders", value: 60, spark: [14, 15, 10, 12, 7, 8, 3, 2], color: ASTER_MID },
  { label: "Conversion", value: 68, spark: [15, 11, 13, 9, 10, 6, 4, 1], color: ASTER_MID },
];

/* Main chart: plot area x 80–464, y 212–314. */
const PLOT = { x: 80, step: 48, top: 212, base: 314 };
const TREND = [298, 286, 291, 268, 274, 250, 255, 234, 222];
const BASELINE = [304, 300, 301, 292, 293, 284, 282, 274, 270];
const PEAK = 7;
const PEAK_X = PLOT.x + PEAK * PLOT.step;
const PLOT_END = PLOT.x + (TREND.length - 1) * PLOT.step;

const BARS = [18, 26, 22, 32, 28, 38, 44, 50];

/* Donut: r 22 → circumference ≈ 138.2 */
const RING = 2 * Math.PI * 22;
const SEGMENTS = [
  { share: 0.5, color: NAVY, legend: 72 },
  { share: 0.3, color: ACCENT, legend: 56 },
  { share: 0.2, color: ASTER, legend: 64 },
];

const REPORTS = [
  { bar: 84, color: ACCENT, spark: [14, 10, 12, 6, 8, 2] },
  { bar: 68, color: NAVY, spark: [12, 13, 8, 9, 5, 4] },
  { bar: 76, color: ASTER, spark: [8, 12, 6, 10, 4, 6] },
  { bar: 60, color: NAVY, spark: [15, 11, 12, 7, 6, 2] },
  { bar: 88, color: ASTER, spark: [10, 8, 11, 6, 7, 3] },
  { bar: 72, color: ACCENT, spark: [13, 12, 9, 10, 5, 3] },
];

export function AnalyticsVisual({ className }: { className?: string }) {
  const trendPath = curve(TREND, PLOT.x, PLOT.step);
  let ringStart = 0;
  const ring = SEGMENTS.map((s) => {
    const len = s.share * RING;
    const seg = { ...s, dash: `${len - 2} ${RING - len + 2}`, offset: -ringStart };
    ringStart += len;
    return seg;
  });

  return (
    <svg
      viewBox="0 0 760 520"
      className={className}
      role="img"
      aria-label="Illustrative example of a performance dashboard with metric cards, a conversion trend chart, a bar chart, a channel breakdown and a report list"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="inherit"
    >
      <title>Illustrative performance dashboard</title>
      <defs>
        {/* The brand's petrol-to-cyan gradient, rising toward the upper right */}
        <linearGradient id="ana-accent" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#062836" />
          <stop offset="0.55" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <filter id="ana-panel-glow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="9" floodColor={ASTER} floodOpacity="0.3" />
        </filter>
        <linearGradient id="ana-area-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1cdee1" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0a5e67" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Panel */}
      <rect x="28" y="24" width="704" height="468" rx="16" fill={SHEET} stroke={SHEET_EDGE} filter="url(#ana-panel-glow)" />

      {/* Header */}
      <text x="48" y="63" fontSize="13" fontWeight="600" fill={NAVY}>
        Performance overview
      </text>
      <rect x="592" y="46" width="120" height="24" rx="12" fill={SURFACE} />
      <rect x="594" y="48" width="38" height="20" rx="10" fill="#ffffff" stroke={BORDER} />
      {[613, 652, 691].map((cx, i) => (
        <rect key={cx} x={cx - 9} y="56" width="18" height="4" rx="2" fill={i === 0 ? NAVY : ASTER} />
      ))}

      {/* Metric cards */}
      {METRICS.map((m, i) => {
        const x = 48 + i * 227;
        return (
          <g key={m.label}>
            <rect x={x} y="84" width="210" height="64" rx="10" fill="#ffffff" stroke={LINE} />
            <text x={x + 14} y="105" fontSize="10" fill={MUTED}>
              {m.label}
            </text>
            <rect x={x + 14} y="114" width={m.value} height="12" rx="6" fill={NAVY} />
            <rect x={x + 14} y="133" width="40" height="4" rx="2" fill={BORDER} />
            <rect x={x + 168} y="94" width="28" height="16" rx="8" fill={ACCENT_TINT} />
            <path
              d={`M${x + 178.5} ${105.5}l7-7m-5 0h5v5`}
              fill="none"
              stroke={ACCENT}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={polyline(m.spark, x + 119, 120, 11)}
              fill="none"
              stroke={m.color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Main trend chart */}
      <rect x="48" y="164" width="432" height="180" rx="10" fill="#ffffff" stroke={LINE} />
      <text x="64" y="186" fontSize="11" fontWeight="600" fill={NAVY}>
        Conversion trend
      </text>
      {[
        { x: 372, color: ACCENT },
        { x: 422, color: ASTER },
      ].map((l) => (
        <g key={l.x}>
          <circle cx={l.x} cy="182" r="3" fill={l.color} />
          <rect x={l.x + 8} y="179.5" width="30" height="5" rx="2.5" fill={BORDER} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => {
        const y = PLOT.top + i * 34;
        return (
          <g key={i}>
            <path d={`M${PLOT.x} ${y}H${PLOT_END}`} stroke={i === 3 ? BORDER : LINE} strokeDasharray={i === 3 ? undefined : "3 4"} />
            <rect x="62" y={y - 2} width="10" height="4" rx="2" fill={BORDER} />
          </g>
        );
      })}
      {TREND.map((_, i) => {
        const x = PLOT.x + i * PLOT.step;
        return (
          <g key={i}>
            <path d={`M${x} ${PLOT.base}v4`} stroke={BORDER} />
            <rect x={x - 8} y="324" width="16" height="4" rx="2" fill={BORDER} />
          </g>
        );
      })}
      <path d={`${trendPath} L${PLOT_END} ${PLOT.base} L${PLOT.x} ${PLOT.base} Z`} fill="url(#ana-area-fill)" />
      <path d={curve(BASELINE, PLOT.x, PLOT.step)} fill="none" stroke={ASTER} strokeWidth="1.5" strokeDasharray="4 4" strokeLinecap="round" />
      <path d={trendPath} fill="none" stroke={ACCENT_FILL} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${PEAK_X} ${TREND[PEAK] + 7}V${PLOT.base}`} stroke={ACCENT} strokeDasharray="2 3" />
      <circle cx={PEAK_X} cy={TREND[PEAK]} r="5" fill="#ffffff" stroke={ACCENT} strokeWidth="2.5" />
      {/* Tooltip */}
      <path d={`M${PEAK_X - 5} 219h10l-5 5z`} fill={NAVY} />
      <rect x={PEAK_X - 32} y="196" width="64" height="24" rx="6" fill={NAVY} />
      <circle cx={PEAK_X - 21} cy="208" r="3" fill={ACCENT_FILL} />
      <rect x={PEAK_X - 13} y="205.5" width="34" height="5" rx="2.5" fill="#ffffff" />

      {/* Bar chart widget */}
      <rect x="48" y="360" width="208" height="96" rx="10" fill="#ffffff" stroke={LINE} />
      <text x="62" y="380" fontSize="10" fontWeight="600" fill={NAVY}>
        Orders by week
      </text>
      <path d="M62 444.5h180" stroke={LINE} />
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={64 + i * 23}
          y={444 - h}
          width="14"
          height={h}
          rx="3"
          fill={i >= BARS.length - 2 ? ACCENT_FILL : i % 2 ? ASTER : BORDER}
        />
      ))}

      {/* Donut widget */}
      <rect x="272" y="360" width="208" height="96" rx="10" fill="#ffffff" stroke={LINE} />
      <text x="286" y="380" fontSize="10" fontWeight="600" fill={NAVY}>
        Channels
      </text>
      <g transform="rotate(-90 318 418)">
        {ring.map((s) => (
          <circle
            key={s.color}
            cx="318"
            cy="418"
            r="22"
            fill="none"
            stroke={s.color}
            strokeWidth="9"
            strokeDasharray={s.dash}
            strokeDashoffset={s.offset}
          />
        ))}
      </g>
      {ring.map((s, i) => (
        <g key={s.color}>
          <circle cx="368" cy={404 + i * 14} r="3.5" fill={s.color} />
          <rect x="378" y={401.5 + i * 14} width={s.legend} height="5" rx="2.5" fill={BORDER} />
        </g>
      ))}

      {/* Report list */}
      <rect x="496" y="164" width="216" height="292" rx="10" fill="#ffffff" stroke={LINE} />
      <text x="510" y="186" fontSize="11" fontWeight="600" fill={NAVY}>
        Reports
      </text>
      <rect x="666" y="179.5" width="32" height="5" rx="2.5" fill={BORDER} />
      {REPORTS.map((r, i) => {
        const y = 200 + i * 40;
        return (
          <g key={i}>
            <path d={`M496 ${y}h216`} stroke={LINE} />
            <circle cx="514" cy={y + 20} r="4" fill={r.color} />
            <rect x="528" y={y + 12} width={r.bar} height="6" rx="3" fill={NAVY} />
            <rect x="528" y={y + 24} width="40" height="4" rx="2" fill={BORDER} />
            <polyline
              points={polyline(r.spark, 643, y + 11, 11)}
              fill="none"
              stroke={r.color === NAVY ? ASTER_MID : r.color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Required disclosure */}
      <text x="48" y="478" fontSize="11" fill={MUTED}>
        Illustrative dashboard
      </text>
    </svg>
  );
}
