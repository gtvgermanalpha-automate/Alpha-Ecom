const NAVY = "#111144";
const ACCENT = "#13c4c9";
const ACCENT_DARK = "#0a7c84";
const ACCENT_TINT = "#e8fbfc";
const ACCENT_FILL = "url(#ops-accent)";
const ASTER = "#9bacd8";
const ASTER_DARK = "#3f5489";
const LINE = "#e7ecf6";
const BORDER = "#cdd7ec";
const SURFACE = "#f2f5fb";
const MUTED = "#5a5a78";

const CHIP = {
  Packed: { bg: ACCENT_TINT, fg: ACCENT_DARK },
  Shipped: { bg: LINE, fg: ASTER_DARK },
  Delivered: { bg: NAVY, fg: "#ffffff" },
} as const;

const ORDERS: { status: keyof typeof CHIP; id: number; name: number; thumb: string }[] = [
  { status: "Packed", id: 44, name: 92, thumb: "#c4f5f6" },
  { status: "Shipped", id: 52, name: 76, thumb: BORDER },
  { status: "Delivered", id: 40, name: 100, thumb: LINE },
  { status: "Shipped", id: 48, name: 68, thumb: "#b4c1e2" },
  { status: "Packed", id: 44, name: 84, thumb: LINE },
];

const LISTINGS = [
  { live: true, title: 76, tint: "#c4f5f6", mark: ACCENT },
  { live: true, title: 60, tint: LINE, mark: ASTER },
  { live: false, title: 68, tint: SURFACE, mark: BORDER },
];

const STEPS = [
  { label: "Order", x: 152, state: "done" },
  { label: "Pick", x: 299, state: "done" },
  { label: "Pack", x: 445, state: "active" },
  { label: "Ship", x: 592, state: "todo" },
] as const;

/* Sidebar glyphs, drawn inside a 32×32 tile. */
const NAV = [
  "M10 10h5v5h-5zM17 10h5v5h-5zM10 17h5v5h-5zM17 17h5v5h-5z",
  "M10 11h12M10 16h12M10 21h8",
  "M10 13l6-3 6 3v7l-6 3-6-3zM10 13l6 3 6-3M16 16v7",
  "M11 22v-5M16 22V12M21 22v-7",
  "M10 21l4-5 3 3 5-7",
];
const NAV_ACTIVE = 1;

const TABLE = { x: 96, y: 104, w: 336, head: 30, row: 36 };
const LIST = { x: 448, y: 104, w: 200, h: 210 };
const FLOW = { x: 96, y: 330, w: 552, h: 114, cy: 384 };

export function OperationsVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 520"
      className={className}
      role="img"
      aria-label="Illustration of an order management dashboard with an orders table, product listings and a fulfilment workflow"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="inherit"
    >
      <title>Order management dashboard illustration</title>
      <defs>
        {/* The brand's petrol-to-cyan gradient, rising toward the upper right */}
        <linearGradient id="ops-accent" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#062836" />
          <stop offset="0.55" stopColor="#0a5e67" />
          <stop offset="1" stopColor="#1cdee1" />
        </linearGradient>
        <filter id="ops-window-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={NAVY} floodOpacity="0.12" />
        </filter>
        <filter id="ops-card-shadow" x="-20%" y="-30%" width="140%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor={NAVY} floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Window frame */}
      <rect x="24" y="20" width="640" height="440" rx="12" fill="#ffffff" stroke={BORDER} filter="url(#ops-window-shadow)" />

      {/* Top bar */}
      <path d="M24.5 60V32A11.5 11.5 0 0 1 36 20.5h616A11.5 11.5 0 0 1 663.5 32v28z" fill={SURFACE} />
      <path d="M24 60h640" stroke={BORDER} />
      <circle cx="44" cy="40" r="4" fill={ACCENT_FILL} />
      <circle cx="58" cy="40" r="4" fill={ASTER} />
      <circle cx="72" cy="40" r="4" fill={BORDER} />
      <rect x="232" y="30" width="224" height="20" rx="10" fill="#ffffff" stroke={BORDER} />
      <circle cx="246" cy="39.5" r="3.5" fill="none" stroke={ASTER} strokeWidth="1.5" />
      <path d="M248.6 42.1l2.4 2.4" stroke={ASTER} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="258" y="37.5" width="64" height="5" rx="2.5" fill={BORDER} />
      <rect x="600" y="34" width="12" height="12" rx="4" fill={BORDER} />
      <circle cx="640" cy="40" r="8" fill={ASTER} />

      {/* Sidebar */}
      <path d="M80 60v400" stroke={LINE} />
      {NAV.map((d, i) => {
        const active = i === NAV_ACTIVE;
        return (
          <g key={d} transform={`translate(36 ${76 + i * 40})`}>
            {active && <rect width="32" height="32" rx="8" fill={ACCENT_TINT} />}
            <path
              d={d}
              fill="none"
              stroke={active ? ACCENT : ASTER}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <circle cx="52" cy="432" r="8" fill={LINE} />

      {/* Page heading */}
      <text x="96" y="87" fontSize="13" fontWeight="600" fill={NAVY}>
        Orders
      </text>
      <rect x="508" y="72" width="64" height="20" rx="6" fill="#ffffff" stroke={BORDER} />
      <rect x="524" y="79.5" width="32" height="5" rx="2.5" fill={ASTER} />
      <rect x="584" y="72" width="64" height="20" rx="6" fill={ACCENT_FILL} />
      <rect x="600" y="79.5" width="32" height="5" rx="2.5" fill="#ffffff" />

      {/* Orders table */}
      <rect
        x={TABLE.x}
        y={TABLE.y}
        width={TABLE.w}
        height={TABLE.head + TABLE.row * ORDERS.length}
        rx="10"
        fill="#ffffff"
        stroke={LINE}
      />
      {[
        { label: "Order", x: 142 },
        { label: "Product", x: 208 },
        { label: "Status", x: 352 },
      ].map((h) => (
        <text key={h.label} x={h.x} y={TABLE.y + 19} fontSize="9" fill={MUTED}>
          {h.label}
        </text>
      ))}
      {ORDERS.map((o, i) => {
        const y = TABLE.y + TABLE.head + i * TABLE.row;
        const chip = CHIP[o.status];
        return (
          <g key={i}>
            <path d={`M${TABLE.x} ${y}h${TABLE.w}`} stroke={LINE} />
            <rect x="110" y={y + 8} width="20" height="20" rx="5" fill={o.thumb} />
            <rect x="142" y={y + 15} width={o.id} height="6" rx="3" fill={NAVY} />
            <rect x="208" y={y + 11} width={o.name} height="6" rx="3" fill={BORDER} />
            <rect x="208" y={y + 21} width={o.name - 36} height="4" rx="2" fill={LINE} />
            <rect x="352" y={y + 9} width="64" height="18" rx="9" fill={chip.bg} />
            <text x="384" y={y + 21.5} fontSize="9" fontWeight="600" textAnchor="middle" fill={chip.fg}>
              {o.status}
            </text>
          </g>
        );
      })}

      {/* Product listings */}
      <rect x={LIST.x} y={LIST.y} width={LIST.w} height={LIST.h} rx="10" fill={SURFACE} stroke={LINE} />
      <text x={LIST.x + 12} y={LIST.y + 20} fontSize="11" fontWeight="600" fill={NAVY}>
        Listings
      </text>
      <rect x={LIST.x + 156} y={LIST.y + 13} width="32" height="6" rx="3" fill={BORDER} />
      {LISTINGS.map((p, i) => {
        const x = LIST.x + 12;
        const y = LIST.y + 32 + i * 58;
        return (
          <g key={i}>
            <rect x={x} y={y} width="176" height="50" rx="8" fill="#ffffff" stroke={LINE} />
            <rect x={x + 8} y={y + 8} width="34" height="34" rx="6" fill={p.tint} />
            <circle cx={x + 19} cy={y + 19} r="3" fill={p.mark} />
            <path d={`M${x + 13} ${y + 36}l8-8 5 5 4-4 6 7z`} fill={p.mark} opacity="0.7" />
            <rect x={x + 52} y={y + 11} width={p.title} height="6" rx="3" fill={NAVY} />
            <rect x={x + 52} y={y + 22} width={p.title - 28} height="4" rx="2" fill={BORDER} />
            <rect x={x + 52} y={y + 32} width="32" height="10" rx="5" fill={LINE} />
            <rect x={x + 136} y={y + 8} width="32" height="16" rx="8" fill={p.live ? ACCENT_TINT : LINE} />
            <text
              x={x + 152}
              y={y + 19.5}
              fontSize="9"
              fontWeight="600"
              textAnchor="middle"
              fill={p.live ? ACCENT_DARK : ASTER_DARK}
            >
              {p.live ? "Live" : "Draft"}
            </text>
          </g>
        );
      })}

      {/* Fulfilment workflow */}
      <rect x={FLOW.x} y={FLOW.y} width={FLOW.w} height={FLOW.h} rx="10" fill="#ffffff" stroke={LINE} />
      <text x={FLOW.x + 16} y={FLOW.y + 22} fontSize="11" fontWeight="600" fill={NAVY}>
        Fulfilment
      </text>
      {STEPS.slice(0, -1).map((s, i) => {
        const done = STEPS[i + 1].state !== "todo";
        return (
          <path
            key={s.label}
            d={`M${s.x + 18} ${FLOW.cy}H${STEPS[i + 1].x - 18}`}
            stroke={done ? NAVY : BORDER}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={done ? undefined : "2 6"}
          />
        );
      })}
      {STEPS.map((s) => (
        <g key={s.label}>
          {s.state === "active" && <circle cx={s.x} cy={FLOW.cy} r="17" fill={ACCENT} opacity="0.16" />}
          <circle
            cx={s.x}
            cy={FLOW.cy}
            r="12"
            fill={s.state === "done" ? NAVY : s.state === "active" ? ACCENT_FILL : "#ffffff"}
            stroke={s.state === "todo" ? BORDER : "none"}
            strokeWidth="1.5"
          />
          {s.state === "done" ? (
            <path
              d={`M${s.x - 4.5} ${FLOW.cy}l3 3 6-6`}
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <circle cx={s.x} cy={FLOW.cy} r="3.5" fill={s.state === "active" ? "#ffffff" : BORDER} />
          )}
          <text
            x={s.x}
            y={FLOW.cy + 30}
            fontSize="10"
            fontWeight={s.state === "active" ? 600 : 500}
            textAnchor="middle"
            fill={s.state === "active" ? ACCENT_DARK : s.state === "todo" ? MUTED : NAVY}
          >
            {s.label}
          </text>
        </g>
      ))}

      {/* Floating parcel card */}
      <g className="animate-float-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <rect x="540" y="428" width="164" height="80" rx="12" fill="#ffffff" stroke={BORDER} filter="url(#ops-card-shadow)" />
        <rect x="552" y="440" width="32" height="32" rx="8" fill={ACCENT_TINT} />
        <path
          d="M559 452l9-4.5 9 4.5v9l-9 4.5-9-4.5zM559 452l9 4.5 9-4.5M568 456.5v9"
          fill="none"
          stroke={ACCENT}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="594" y="454" fontSize="10" fontWeight="600" fill={NAVY}>
          In transit
        </text>
        <rect x="594" y="461" width="56" height="5" rx="2.5" fill={BORDER} />
        <rect x="552" y="486" width="140" height="6" rx="3" fill={LINE} />
        <rect x="552" y="486" width="92" height="6" rx="3" fill={ACCENT_FILL} />
        <circle cx="644" cy="489" r="5" fill="#ffffff" stroke={ACCENT} strokeWidth="2" />
      </g>
    </svg>
  );
}
