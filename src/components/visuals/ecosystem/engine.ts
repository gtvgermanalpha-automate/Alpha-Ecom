import {
  DUST_STYLES,
  LEVELS,
  VIEW,
  camera,
  drawDust,
  drawLines,
  drawSheets,
  hubPoints,
  levelStyle,
  light,
  restState,
} from "./scene";

/*
 * Draws the scene on a canvas and moves it. Loaded on its own, after the page is up.
 * The first frame is the still the server drew, so the change-over cannot be seen.
 */

const TAU = Math.PI * 2;
const SWAY = 0.22; // radians to each side
const SWAY_SECONDS = 18;
const ORBIT_SECONDS = 40;
const ROUND_SECONDS = 13;
const PULSE_SECONDS = [6.8, 7.6, 7.2, 4.6, 5.2, 4.9];
const OPENING = 0.25; // how much the scene opens as it scrolls away

const styles = Array.from({ length: LEVELS }, (_, i) => levelStyle(i));

/** The soft light, painted once and then only copied. */
function glowSprite() {
  const size = 256;
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = size;
  const c = sprite.getContext("2d");
  if (c) {
    const g = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [stop, alpha] of [[0, 0.55], [0.35, 0.17], [0.7, 0.035], [1, 0]]) {
      g.addColorStop(stop, `rgba(28,222,225,${alpha})`);
    }
    c.fillStyle = g;
    c.fillRect(0, 0, size, size);
  }
  return sprite;
}

export type Engine = {
  setPlaying(on: boolean): void;
  /** The hub under the pointer or holding the keyboard focus; -1 for none. */
  setActive(hub: number): void;
  destroy(): void;
};

export function start({
  stage,
  canvas,
  hubs,
  satellites,
  onTooSlow,
}: {
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  /** The links laid over the hubs, moved along with them. */
  hubs: HTMLElement[];
  satellites: number[];
  /** Called when the device cannot keep up; the caller goes back to the still. */
  onTooSlow: () => void;
}): Engine | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const state = restState();
  const rest = hubPoints(camera(state));
  const sprite = glowSprite();
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let width = 0;
  let dpr = 1;
  let centre = 0; // the scene's middle, measured from the top of the page
  let playing = true;
  let inView = true;
  let active = -1;
  let lite = false;
  let raf = 0;
  let last = 0;

  let swayClock = 0;
  let swayPace = 0; // eases in from standing still, and out again while a hub is pointed at
  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };

  function draw() {
    if (!ctx || !width) return;
    const unit = (width * dpr) / VIEW;
    const px = VIEW / width; // one CSS pixel, in drawing units
    const cam = camera(state);
    ctx.setTransform(unit, 0, 0, unit, 0, 0);
    ctx.clearRect(0, 0, VIEW, VIEW);
    ctx.lineJoin = "round";

    const { glows, dots, comets } = light(state, cam, satellites);
    for (const g of glows) {
      ctx.globalAlpha = Math.min(1, g.alpha);
      ctx.drawImage(sprite, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
    }

    if (!lite) {
      const sheets: { alpha: number; path: Path2D }[] = [];
      drawSheets(state, cam, (alpha) => {
        const path = new Path2D();
        sheets.push({ alpha, path });
        return path;
      });
      ctx.fillStyle = "#1cdee1";
      for (const s of sheets) {
        ctx.globalAlpha = s.alpha;
        ctx.fill(s.path);
      }

      const dust = DUST_STYLES.map(() => new Path2D());
      drawDust(cam, (size) => dust[size]);
      ctx.strokeStyle = "#a5eff0";
      ctx.lineCap = "round";
      dust.forEach((path, i) => {
        ctx.globalAlpha = DUST_STYLES[i].alpha;
        ctx.lineWidth = DUST_STYLES[i].width * px;
        ctx.stroke(path);
      });
    }

    const lines = styles.map(() => new Path2D());
    drawLines(state, cam, (level) => lines[level], lite);
    ctx.lineCap = "butt";
    lines.forEach((path, i) => {
      ctx.strokeStyle = styles[i].color;
      ctx.globalAlpha = styles[i].alpha;
      ctx.lineWidth = styles[i].width * px;
      ctx.stroke(path);
    });

    ctx.lineCap = "round";
    for (const c of comets) {
      const a = c.points[0];
      const b = c.points[c.points.length - 1];
      const tail = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      tail.addColorStop(0, "rgba(28,222,225,0)");
      tail.addColorStop(1, "rgb(217,255,255)");
      ctx.strokeStyle = tail;
      ctx.globalAlpha = c.alpha;
      ctx.lineWidth = c.width * px;
      ctx.beginPath();
      c.points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
    }

    for (const d of dots) {
      ctx.fillStyle = d.color;
      ctx.globalAlpha = Math.min(1, d.alpha);
      ctx.beginPath();
      ctx.arc(d.x, d.y, (d.size / 2) * px, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    hubPoints(cam).forEach((p, i) => {
      const hub = hubs[i];
      if (hub) hub.style.transform = `translate3d(${(p.x - rest[i].x) / px}px, ${(p.y - rest[i].y) / px}px, 0)`;
    });
  }

  /** Moves the scene on by `dt` seconds. Returns whether anything is still changing. */
  function step(dt: number) {
    let settling = false;
    state.focus = state.focus.map((f, i) => {
      const goal = i === active ? 1 : 0;
      const next = f + (goal - f) * (1 - Math.exp(-dt / 0.14));
      if (Math.abs(goal - next) < 0.01) return goal;
      settling = true;
      return next;
    });
    if (!playing) return settling;

    // While a hub is pointed at, the scene holds still so its link does not slip away.
    swayPace += ((active < 0 ? 1 : 0) - swayPace) * (1 - Math.exp(-dt / 0.5));
    swayClock += dt * swayPace;
    if (active < 0) {
      const ease = 1 - Math.exp(-dt / 0.35);
      lean.x += (pointer.x - lean.x) * ease;
      lean.y += (pointer.y - lean.y) * ease;
    }
    state.yaw = SWAY * Math.sin((TAU * swayClock) / SWAY_SECONDS) + 0.12 * lean.x;
    state.pitch = 0.06 * lean.y;
    state.spin += (dt * TAU) / ORBIT_SECONDS;
    state.lead = (state.lead + dt / ROUND_SECONDS) % 1;
    state.pulses = state.pulses.map((p, i) => {
      const lit = i < 3 ? Math.max(state.focus[i], state.focus[(i + 1) % 3]) : state.focus[i - 3];
      return (p + (dt * (1 + lit)) / PULSE_SECONDS[i]) % 1;
    });
    const above = window.innerHeight * 0.42 - (centre - window.scrollY);
    state.spread = 1 + OPENING * Math.min(1, Math.max(0, above / (width * 0.6 || 1)));
    return true;
  }

  // Judged on 40 frames at a time: drawing that takes too long, or frames that come too late.
  let frames = 0;
  let cost = 0;
  let waited = 0;
  function judge(drawing: number, gap: number) {
    frames++;
    cost += drawing;
    waited += gap;
    if (frames < 40) return;
    const slow = cost / frames > 8 || waited / frames > 42;
    frames = cost = waited = 0;
    if (!slow) return;
    if (lite) return onTooSlow();
    lite = true;
    measure();
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const gap = now - last;
    if (gap < 12) return; // 60 frames a second are enough on a faster screen
    last = now;
    const changing = step(Math.min(0.05, gap / 1000));
    const before = performance.now();
    draw();
    if (!changing) {
      cancelAnimationFrame(raf);
      raf = 0;
      return;
    }
    judge(performance.now() - before, gap);
  }

  /** Runs only while there is something to see. */
  function wake() {
    const wanted = inView && !document.hidden;
    if (wanted && !raf) {
      last = performance.now();
      frames = cost = waited = 0;
      raf = requestAnimationFrame(frame);
    } else if (!wanted && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function measure() {
    const box = stage.getBoundingClientRect();
    width = stage.offsetWidth;
    centre = box.top + window.scrollY + box.height / 2;
    dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : width < 640 ? 2 : 1.75);
    canvas.width = canvas.height = Math.round(width * dpr);
    draw();
  }

  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onLeave = () => {
    pointer.x = pointer.y = 0;
  };

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  const view = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    wake();
  });
  view.observe(stage);
  document.addEventListener("visibilitychange", wake);
  if (finePointer) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  measure();
  wake();

  return {
    setPlaying(on) {
      playing = on;
      wake();
    },
    setActive(hub) {
      active = hub;
      wake();
    },
    destroy() {
      cancelAnimationFrame(raf);
      resize.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      hubs.forEach((hub) => hub.style.removeProperty("transform"));
    },
  };
}
