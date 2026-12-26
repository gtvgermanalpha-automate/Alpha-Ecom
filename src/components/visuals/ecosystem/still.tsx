import { DUST_STYLES, VIEW, camera, drawDust, drawLines, drawSheets, levelStyle, light, restState } from "./scene";

const tenth = (v: number) => Math.round(v * 10);
const n = (v: number) => String(tenth(v) / 10);

/** Pens that write SVG path data, in steps from the last point to keep the page small. */
function pathPens() {
  const paths = new Map<number, { d: string; x: number; y: number }>();
  const pen = (key: number) => {
    const p = paths.get(key) ?? { d: "", x: 0, y: 0 };
    paths.set(key, p);
    const put = (command: string, x: number, y: number) => {
      const [tx, ty] = [tenth(x), tenth(y)];
      p.d += `${command}${(tx - p.x) / 10} ${(ty - p.y) / 10}`;
      p.x = tx;
      p.y = ty;
    };
    return {
      moveTo: (x: number, y: number) => put("m", x, y),
      lineTo: (x: number, y: number) => put("l", x, y),
    };
  };
  return { paths, pen };
}

/**
 * The scene at rest, drawn on the server. It is what everyone sees first, and all that
 * visitors see who prefer less motion, save data or have scripts off.
 */
export function EcosystemStill({ satellites, className }: { satellites: number[]; className?: string }) {
  const state = restState();
  const cam = camera(state);
  const lines = pathPens();
  drawLines(state, cam, lines.pen);
  const dust = pathPens();
  drawDust(cam, dust.pen);
  const sheets: { alpha: number; pens: ReturnType<typeof pathPens> }[] = [];
  drawSheets(state, cam, (alpha) => {
    const pens = pathPens();
    sheets.push({ alpha, pens });
    return pens.pen(0);
  });
  const { glows, dots, comets } = light(state, cam, satellites);

  return (
    <svg viewBox={`0 0 ${VIEW} ${VIEW}`} fill="none" aria-hidden className={className}>
      <defs>
        <radialGradient id="eco-glow">
          <stop offset="0" stopColor="#1cdee1" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#1cdee1" stopOpacity="0.17" />
          <stop offset="0.7" stopColor="#1cdee1" stopOpacity="0.035" />
          <stop offset="1" stopColor="#1cdee1" stopOpacity="0" />
        </radialGradient>
        {comets.map((c, i) => {
          const a = c.points[0];
          const b = c.points[c.points.length - 1];
          return (
            <linearGradient key={i} id={`eco-tail-${i}`} gradientUnits="userSpaceOnUse" x1={n(a.x)} y1={n(a.y)} x2={n(b.x)} y2={n(b.y)}>
              <stop offset="0" stopColor="#1cdee1" stopOpacity="0" />
              <stop offset="1" stopColor="#d9ffff" stopOpacity={c.alpha.toFixed(2)} />
            </linearGradient>
          );
        })}
      </defs>

      {glows.map((g, i) => (
        <circle key={i} cx={n(g.x)} cy={n(g.y)} r={n(g.r)} fill="url(#eco-glow)" opacity={g.alpha.toFixed(2)} />
      ))}
      {sheets.map((s, i) => (
        <path key={i} d={s.pens.paths.get(0)?.d} fill="#1cdee1" fillOpacity={s.alpha.toFixed(3)} />
      ))}
      <g strokeLinejoin="round">
        {[...dust.paths].map(([size, { d }]) => (
          <path
            key={`d${size}`}
            d={d}
            stroke="#a5eff0"
            strokeLinecap="round"
            strokeWidth={DUST_STYLES[size].width}
            strokeOpacity={DUST_STYLES[size].alpha}
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {[...lines.paths]
          .sort((a, b) => a[0] - b[0])
          .map(([level, { d }]) => {
            const s = levelStyle(level);
            return (
              <path
                key={level}
                d={d}
                stroke={s.color}
                strokeOpacity={s.alpha.toFixed(2)}
                strokeWidth={s.width.toFixed(2)}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        {comets.map((c, i) => (
          <path
            key={`c${i}`}
            d={c.points.map((p, j) => `${j ? "L" : "M"}${n(p.x)} ${n(p.y)}`).join("")}
            stroke={`url(#eco-tail-${i})`}
            strokeWidth={c.width}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {/* Dots are zero-length strokes with round ends, so they keep their size in pixels. */}
        {dots.map((d, i) => (
          <path
            key={`o${i}`}
            d={`M${n(d.x)} ${n(d.y)}h.05`}
            stroke={d.color}
            strokeOpacity={d.alpha.toFixed(2)}
            strokeWidth={d.size.toFixed(1)}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
