/*
 * The hero's scene, as plain maths: three service hubs on a tilted orbit around the company
 * mark, bundles of fine currents that run hub to hub and into the core, and one current that
 * leaves it. The server draws it once as SVG (still.tsx) and the browser draws the same
 * scene on a canvas (engine.ts), so the two match and the hand-over cannot be seen.
 *
 * World: core at the origin, y up, +z away from the viewer. Drawn in a square of VIEW units.
 */

export const VIEW = 1000;
const FOCAL = 5;
const PITCH = 0.489;
const UNIT = 170; // drawing units per world unit at the core's depth
const RING = 1.6;
const TAU = Math.PI * 2;

/** One hub per service area, in the order of the areas: back left, front, back right. */
const HUBS = [
  { angle: (Math.PI * 5) / 6, y: 0.9, tilt: 0.12 },
  { angle: (Math.PI * 3) / 2, y: -0.35, tilt: -0.1 },
  { angle: (Math.PI * 13) / 6, y: 0.9, tilt: 0.04 },
];
export const HUB_COUNT = HUBS.length;

type Vec = [number, number, number];

const at = (angle: number, r: number, y: number): Vec => [Math.cos(angle) * r, y, Math.sin(angle) * r];
const add = (a: Vec, b: Vec, k = 1): Vec => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

const HUB_POS = HUBS.map((h) => at(h.angle, RING, h.y));

/* ─── Currents ───────────────────────────────────────────────── */

type Bundle = {
  /** The middle line, which the pulses follow. */
  path: (t: number) => Vec;
  /** Half-width of the ribbon along its length. */
  width: (t: number) => number;
  twist: number;
  lines: number;
  strength: number;
  /** Opacity along its length. */
  fade: (t: number) => number;
  /** The hubs it belongs to: they light it when pointed at. Empty for the one that leaves. */
  hubs: number[];
};

const bezier = (a: Vec, b: Vec, c: Vec, d: Vec) => (t: number): Vec => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [0, 1, 2].map((i) => a[i] * w[0] + b[i] * w[1] + c[i] * w[2] + d[i] * w[3]) as Vec;
};

/** Hub to the next hub, along the orbit. */
const orbitBundle = (i: number): Bundle => {
  const from = HUBS[i];
  const to = HUBS[(i + 1) % HUBS.length];
  return {
    path: (t) => {
      const angle = from.angle + (TAU / 3) * t;
      return at(angle, RING + 0.1 * Math.sin(Math.PI * t), mix(from.y, to.y, t * t * (3 - 2 * t)));
    },
    width: (t) => 0.19 * Math.sin(Math.PI * t),
    twist: 1.9,
    lines: 7,
    strength: 0.72,
    fade: () => 1,
    hubs: [i, (i + 1) % HUBS.length],
  };
};

/** Hub into the core, curling in the direction the orbit runs. */
const inwardBundle = (i: number): Bundle => {
  const { angle, y } = HUBS[i];
  return {
    path: bezier(HUB_POS[i], at(angle + 0.5, 1.15, y * 0.8 + 0.16), at(angle + 1.0, 0.7, y * 0.25 + 0.1), [0, 0, 0]),
    width: (t) => 0.21 * Math.sin(Math.PI * t) ** 0.8,
    twist: 2.7,
    lines: 9,
    strength: 0.85,
    fade: (t) => 0.55 + 0.45 * t,
    hubs: [i],
  };
};

/** Out of the core, up and past the viewer: what the three make together. */
const outward: Bundle = {
  path: bezier([0, 0, 0], [0.9, -0.28, -0.35], [1.9, 0.25, -0.95], [3.1, 2.05, -1.55]),
  width: (t) => 0.03 + 0.46 * t ** 1.5,
  twist: 1.7,
  lines: 15,
  strength: 1.1,
  fade: (t) => clamp((1 - t) / 0.35),
  hubs: [],
};

const ORBITS = HUBS.map((_, i) => orbitBundle(i));
const INWARD = HUBS.map((_, i) => inwardBundle(i));
const BUNDLES = [...ORBITS, ...INWARD, outward];
const OUT = BUNDLES.length - 1;

const POINTS = 24; // segments per line
const CHUNK = 3; // segments that share one opacity

/** World points of every line. They never change, so they are worked out once. */
const LINES = BUNDLES.flatMap((b, bundle) =>
  Array.from({ length: b.lines }, (_, n) => {
    const k = b.lines > 1 ? (n / (b.lines - 1)) * 2 - 1 : 0;
    const points = Array.from({ length: POINTS + 1 }, (_, p) => {
      const t = p / POINTS;
      const c = b.path(t);
      const along = unit(add(b.path(Math.min(1, t + 0.01)), b.path(Math.max(0, t - 0.01)), -1));
      const side = unit(cross(along, [0, 1, 0]));
      const up = cross(side, along);
      const turn = 0.9 + b.twist * t;
      const w = b.width(t) * k;
      return add(add(c, side, w * Math.cos(turn)), up, w * Math.sin(turn));
    });
    return { bundle, k, points, spare: n % 2 === 1 };
  })
);

const circle = (centre: Vec, r: number, tilt: number, steps: number): Vec[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = (i / steps) * TAU;
    return [centre[0] + r * Math.cos(a), centre[1] + r * Math.sin(a) * Math.sin(tilt), centre[2] + r * Math.sin(a) * Math.cos(tilt)];
  });

const SATELLITE_ORBITS = [0.36, 0.56];
const RINGS = [
  ...HUBS.flatMap((h, hub) =>
    SATELLITE_ORBITS.map((r) => ({ hub, strength: 0.42, points: circle(HUB_POS[hub], r, h.tilt, 36) }))
  ),
  { hub: -1, strength: 0.5, points: circle([0, 0, 0], 1, 0, 48) },
  { hub: -1, strength: 0.26, points: circle([0, 0, 0], 1.12, 0, 48) },
];

/* A quiet field of dust. The golden angle spreads it evenly without looking laid out. */
const DUST = Array.from({ length: 84 }, (_, i) => {
  const y = 1 - ((i + 0.5) / 84) * 2;
  const a = i * 2.39996;
  const r = 1.75 + 0.95 * ((i * 0.618) % 1);
  const flat = Math.sqrt(1 - y * y);
  return { at: [Math.cos(a) * flat * r, y * r * 0.9, Math.sin(a) * flat * r] as Vec, size: i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0 };
});
export const DUST_STYLES = [
  { width: 1.1, alpha: 0.26 },
  { width: 1.6, alpha: 0.38 },
  { width: 2.2, alpha: 0.55 },
];

/* ─── State ──────────────────────────────────────────────────── */

export type SceneState = {
  yaw: number;
  pitch: number;
  /** 1 at rest; the scene opens up as it scrolls away. */
  spread: number;
  /** Turn of the satellites, in radians. */
  spin: number;
  /** Place of the small pulse on each hub-to-hub and hub-to-core current, 0 to 1. */
  pulses: number[];
  /** Place of the bright pulse on its round, 0 to 1. */
  lead: number;
  /** How far each hub is lit by the pointer or the keyboard, 0 to 1. */
  focus: number[];
};

export const restState = (): SceneState => ({
  yaw: 0,
  pitch: 0,
  spread: 1,
  spin: 0.5,
  pulses: [0.52, 0.3, 0.66, 0.42, 0.34, 0.6],
  lead: 0.72,
  focus: [0, 0, 0],
});

/* ─── Projection ─────────────────────────────────────────────── */

export type Point = { x: number; y: number; scale: number; near: number };

export function camera({ yaw, pitch, spread }: Pick<SceneState, "yaw" | "pitch" | "spread">) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(PITCH + pitch);
  const sp = Math.sin(PITCH + pitch);
  return ([x, y, z]: Vec): Point => {
    const x1 = (x * cy + z * sy) * spread;
    const z1 = (-x * sy + z * cy) * spread;
    const y1 = y * spread;
    const y2 = y1 * cp + z1 * sp;
    const z2 = -y1 * sp + z1 * cp;
    const scale = FOCAL / Math.max(1.2, FOCAL + z2);
    return {
      x: VIEW / 2 + x1 * scale * UNIT,
      y: VIEW / 2 - y2 * scale * UNIT,
      scale,
      near: clamp((1.9 - z2) / 3.8),
    };
  };
}
export type Camera = ReturnType<typeof camera>;

/** Where the hubs stand, for the links laid over the drawing. */
export const hubPoints = (cam: Camera) => HUB_POS.map(cam);

/* ─── Lines ──────────────────────────────────────────────────── */

/** Lines are gathered by brightness, so a frame is a few long strokes and not hundreds. */
export const LEVELS = 12;
/** Style of a line group: brighter lines are nearer, so they are also a little heavier. */
export function levelStyle(level: number) {
  const t = (level + 0.5) / LEVELS;
  return {
    color: `rgb(${Math.round(mix(18, 150, t))},${Math.round(mix(160, 246, t))},${Math.round(mix(172, 247, t))})`,
    alpha: t * 0.9,
    width: 0.7 + t * 0.75,
  };
}

export interface Pen {
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
}

/** How bright a current is while one of the hubs is pointed at. */
function emphasis(hubs: number[], focus: number[]) {
  const lit = Math.max(...focus);
  if (lit < 0.004) return 1;
  const own = hubs.length ? Math.max(...hubs.map((h) => focus[h])) : lit * 0.5;
  return 1 - 0.62 * (lit - own) + 0.45 * own;
}

export function drawLines(state: SceneState, cam: Camera, pen: (level: number) => Pen, lite = false) {
  const run = (points: Vec[], alpha: (t: number) => number) => {
    const last = points.length - 1;
    let a = cam(points[0]);
    let drawn = -1;
    for (let i = 0; i < last; i += CHUNK) {
      const end = Math.min(last, i + CHUNK);
      const seen: Point[] = [];
      for (let j = i + 1; j <= end; j++) seen.push(cam(points[j]));
      const near = (a.near + seen[seen.length - 1].near) / 2;
      const level = Math.min(LEVELS - 1, Math.round(alpha((i + end) / 2 / last) * (0.16 + 0.84 * near) * LEVELS - 0.5));
      if (level >= 0) {
        const p = pen(level);
        // Carry on from the last piece where the brightness is the same.
        if (level !== drawn) p.moveTo(a.x, a.y);
        for (const s of seen) p.lineTo(s.x, s.y);
      }
      drawn = level;
      a = seen[seen.length - 1];
    }
  };

  for (const line of LINES) {
    if (lite && line.spare) continue;
    const b = BUNDLES[line.bundle];
    const base = b.strength * (1 - 0.58 * Math.abs(line.k)) * emphasis(b.hubs, state.focus);
    run(line.points, (t) => base * b.fade(t));
  }
  for (const ring of RINGS) {
    const base = ring.strength * emphasis(ring.hub < 0 ? [] : [ring.hub], state.focus);
    run(ring.points, () => base);
  }
}

/** The faint surface between the outer lines of each current, which makes it a ribbon. */
export function drawSheets(state: SceneState, cam: Camera, sheet: (alpha: number) => Pen) {
  BUNDLES.forEach((b, bundle) => {
    const lines = LINES.filter((l) => l.bundle === bundle);
    const edge = [...lines[0].points, ...[...lines[lines.length - 1].points].reverse()];
    const pen = sheet((b.hubs.length ? 0.05 : 0.075) * Math.min(1.6, emphasis(b.hubs, state.focus)));
    edge.forEach((v, i) => {
      const p = cam(v);
      if (i) pen.lineTo(p.x, p.y);
      else pen.moveTo(p.x, p.y);
    });
  });
}

/** Dust is drawn as zero-length strokes with round ends: one stroke per size. */
export function drawDust(cam: Camera, pen: (size: number) => Pen) {
  for (const d of DUST) {
    const p = cam(d.at);
    const q = pen(d.size);
    q.moveTo(p.x, p.y);
    q.lineTo(p.x + 0.05, p.y);
  }
}

/* ─── Light: glows, hubs, satellites and pulses ──────────────── */

export type Glow = { x: number; y: number; r: number; alpha: number };
/** `size` is a diameter in CSS pixels, so a hub stays crisp however small the scene is. */
export type Dot = { x: number; y: number; size: number; alpha: number; color: string };
export type Comet = { points: Point[]; alpha: number; width: number };

const TAIL = 12;
function comet(bundle: number, head: number, length: number, alpha: number, width: number, cam: Camera): Comet {
  const { path } = BUNDLES[bundle];
  const from = Math.max(0, head - length);
  return {
    points: Array.from({ length: TAIL + 1 }, (_, i) => cam(path(mix(from, head, i / TAIL)))),
    alpha,
    width,
  };
}

/** The bright pulse's round: marketing, website, store, into the core and out again. */
const ROUND = [
  { bundle: 0, until: 0.2 },
  { bundle: 1, until: 0.4 },
  { bundle: HUBS.length + 2, until: 0.6 },
  { bundle: OUT, until: 0.88 },
];
const ARRIVES = 0.6;

const bump = (v: number, centre: number, spread: number) => {
  const d = Math.min(Math.abs(v - centre), 1 - Math.abs(v - centre)) / spread;
  return d < 1 ? (1 - d * d) ** 2 : 0;
};

export function light(state: SceneState, cam: Camera, satellites: number[]) {
  const glows: Glow[] = [];
  const dots: Dot[] = [];
  const comets: Comet[] = [];
  const core = cam([0, 0, 0]);

  // The core brightens as the pulse goes through it.
  const passing = bump(state.lead, ARRIVES + 0.03, 0.12);
  glows.push({ x: core.x, y: core.y, r: 300 * state.spread, alpha: 0.42 + 0.3 * passing });

  hubPoints(cam).forEach((p, i) => {
    const hit = Math.max(state.focus[i], 0.8 * bump(state.lead, i * 0.2, 0.05));
    const shade = emphasis([i], state.focus);
    glows.push({ x: p.x, y: p.y, r: 92 * p.scale * (1 + 0.25 * hit), alpha: clamp((0.32 + 0.4 * p.near + 0.3 * hit) * shade) });
    dots.push(
      { x: p.x, y: p.y, size: 20 * p.scale, alpha: 0.16 + 0.14 * hit, color: "#1cdee1" },
      { x: p.x, y: p.y, size: 10 * p.scale, alpha: clamp(0.95 * shade), color: "#1cdee1" },
      { x: p.x, y: p.y, size: 4.6 * p.scale, alpha: 1, color: "#f2ffff" }
    );

    const { tilt } = HUBS[i];
    const count = satellites[i] ?? 0;
    for (let n = 0; n < count; n++) {
      const outer = n % 2;
      const onOrbit = outer ? Math.floor(count / 2) : Math.ceil(count / 2);
      const a = i * 1.1 + outer * 0.9 + (Math.floor(n / 2) / onOrbit) * TAU + state.spin * (outer ? 0.62 : 1);
      const r = SATELLITE_ORBITS[outer];
      const s = cam(add(HUB_POS[i], [r * Math.cos(a), r * Math.sin(a) * Math.sin(tilt), r * Math.sin(a) * Math.cos(tilt)]));
      dots.push({
        x: s.x,
        y: s.y,
        size: (3.4 + 1.6 * state.focus[i]) * s.scale,
        alpha: clamp((0.3 + 0.7 * s.near) * shade),
        color: "#b9f7f8",
      });
    }
  });

  // Small pulses, softer at both ends of their way so none appears or vanishes at once.
  state.pulses.forEach((head, i) => {
    const alpha = 0.75 * Math.sin(Math.PI * head) ** 0.6 * emphasis(BUNDLES[i].hubs, state.focus);
    if (alpha > 0.02) comets.push(comet(i, head, 0.16, clamp(alpha), 1.4, cam));
  });

  let start = 0;
  for (const leg of ROUND) {
    if (state.lead < leg.until) {
      const head = (state.lead - start) / (leg.until - start);
      const out = leg.bundle === OUT ? clamp((1 - head) / 0.3) : 1;
      const c = comet(leg.bundle, head, 0.32, out, 2.6, cam);
      const tip = c.points[TAIL];
      comets.push(c);
      glows.push({ x: tip.x, y: tip.y, r: 46 * tip.scale, alpha: 0.95 * out });
      dots.push({ x: tip.x, y: tip.y, size: 5 * tip.scale, alpha: out, color: "#ffffff" });
      break;
    }
    start = leg.until;
  }
  return { glows, dots, comets };
}
