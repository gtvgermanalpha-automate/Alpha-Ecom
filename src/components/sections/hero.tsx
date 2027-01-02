"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import * as React from "react";

import { keep } from "@/lib/utils";

/** How long a slide stays up, in milliseconds. */
const STAY = 2000;

/** The sets built for this carousel. Each has its own wall color and a deep shade of it for the words. */
const SETS = {
  gate: ["#cadbeb", "#17324d"],
  shop: ["#d3e7de", "#173c33"],
  stalls: ["#d3d8eb", "#2a2d5c"],
  van: ["#cbe3e7", "#123e47"],
  steps: ["#cdddec", "#1b3357"],
} as const;
export type SetName = keyof typeof SETS;
export type Slide = { title: string; text: string; href?: string; picture: SetName | `/${string}` };

/**
 * One layer of a set: the whole picture, or only the subject cut out of it. The overlay goes
 * between the two, so the subject stands in front of it. Shown by height, so nothing is cut off.
 */
function Layer({ name, cut, first }: { name: SetName; cut?: boolean; first: boolean }) {
  const at = (tall: string) => getImageProps({
    src: `/films/open-${name}${tall}${cut ? "-cut.webp" : ".jpg"}`, alt: "", fill: true, quality: 78, loading: "eager",
    sizes: tall ? "82vh" : "(max-aspect-ratio: 3/2) 160vw, 240vh", fetchPriority: first ? "high" : undefined,
  }).props;
  const tall = at("-tall");
  return (
    <picture className="hs-set" data-cut={cut || undefined}>
      <source media="(max-aspect-ratio: 4/5)" srcSet={tall.srcSet} sizes={tall.sizes} />
      <img {...at("")} alt="" />
    </picture>
  );
}

/** A picture uploaded in the dashboard fills the frame, with a soft light behind the words. */
function Upload({ src, first }: { src: string; first: boolean }) {
  return <img {...getImageProps({ src, alt: "", fill: true, quality: 78, loading: "eager", sizes: "100vw", fetchPriority: first ? "high" : undefined }).props} alt="" className="hs-upload" />; // eslint-disable-line @next/next/no-img-element
}

const isSet = (p: Slide["picture"]): p is SetName => p in SETS;

const tint = (s: Slide) => {
  const [wall, deep] = SETS[isSet(s.picture) ? s.picture : "gate"];
  return { "--wall": wall, "--deep": deep } as React.CSSProperties;
};
/** Each word rises from behind its own edge, one after the other. */
const words = (title: string) =>
  keep(title).split(" ").map((w, i) => <React.Fragment key={i}>{i > 0 && " "}<span className="hs-word"><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span></React.Fragment>);

/**
 * The opening of the home page: one set per slide, its caption in the arch behind it and an arrow
 * at each end. It changes by itself, with the arrows or with a swipe. It waits while the pointer is
 * on a linked title or an arrow, while the keyboard is in it and while it is out of view.
 */
export function Hero({ slides }: { slides: Slide[] }) {
  const n = slides.length;
  const [at, setAt] = React.useState(0);
  const [from, setFrom] = React.useState<number | null>(null);
  const [playing, setPlaying] = React.useState(false);
  const [hold, setHold] = React.useState(false);
  const [all, setAll] = React.useState(false);
  const box = React.useRef<HTMLElement>(null);
  const turn = React.useRef(0);
  const down = React.useRef<{ x: number; y: number } | null>(null);

  // The other pictures load once the page itself has and the visitor moves, touches or scrolls, or
  // after three quiet seconds. Until then a slow phone has enough to do.
  React.useEffect(() => {
    let id = 0;
    const signs = ["pointermove", "pointerdown", "scroll", "keydown"] as const;
    const begin = () => {
      stop();
      React.startTransition(() => {
        setAll(true);
        setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      });
    };
    const start = () => {
      id = window.setTimeout(begin, 3000);
      signs.forEach((n) => window.addEventListener(n, begin, { passive: true, once: true }));
    };
    const stop = () => {
      clearTimeout(id);
      window.removeEventListener("load", start);
      signs.forEach((n) => window.removeEventListener(n, begin));
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return stop;
  }, []);

  const [away, setAway] = React.useState(false);
  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    let seen = true;
    const check = () => setAway(!seen || document.hidden);
    const eye = new IntersectionObserver(([e]) => { seen = e.intersectionRatio > 0.35; check(); }, { threshold: [0, 0.35, 0.7] });
    eye.observe(el);
    document.addEventListener("visibilitychange", check);
    return () => {
      eye.disconnect();
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  const go = async (to: number) => {
    const next = (to + n) % n;
    if (next === at) return;
    const mine = ++turn.current;
    setAll(true);
    // Never open onto an empty frame: wait for every layer of the picture, within reason.
    await new Promise((r) => requestAnimationFrame(r));
    const layers = [...(box.current?.querySelectorAll<HTMLImageElement>(`[data-slide="${next}"] img`) ?? [])];
    await Promise.race([Promise.all(layers.map((l) => l.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 6000))]);
    if (mine !== turn.current) return;
    setFrom(at);
    setAt(next);
  };

  const rest = hold || away;
  const over = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHold(true),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && setHold(false),
  };
  const arrow = (side: "start" | "end") => (
    <button type="button" className="hs-arrow" data-side={side} aria-label={side === "start" ? "Previous slide" : "Next slide"} onClick={() => void go(at + (side === "start" ? -1 : 1))} {...over}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={side === "start" ? "m14.5 5-7 7 7 7" : "m9.5 5 7 7-7 7"} /></svg>
    </button>
  );
  const latest = React.useRef(go);
  React.useEffect(() => { latest.current = go; });
  React.useEffect(() => {
    if (!playing || rest) return;
    const id = setTimeout(() => void latest.current(at + 1), STAY);
    return () => clearTimeout(id);
  }, [at, playing, rest]);

  return (
    <section
      ref={box}
      data-ground="stone"
      aria-roledescription="carousel"
      aria-label="What Alpha Digital Solutions does"
      className="opening on-stone relative overflow-clip bg-stone text-ink"
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHold(false)}
      onPointerDown={(e) => { down.current = e.pointerType === "mouse" && (e.target as HTMLElement).closest(".hs-words") ? null : { x: e.clientX, y: e.clientY }; }}
      onPointerUp={(e) => {
        const d = down.current;
        down.current = null;
        if (!d) return;
        const x = e.clientX - d.x;
        if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(e.clientY - d.y) * 1.4) void go(at + (x < 0 ? 1 : -1));
      }}
      onPointerCancel={() => { down.current = null; }}
    >
      <div className="opening-zoom absolute inset-0" aria-hidden>
        {slides.map((s, i) =>
          i === 0 || all ? (
            <div key={i} data-slide={i} className="hs-pic" style={tint(s)} data-state={i === at ? "on" : i === from ? "out" : undefined} data-first={from === null || undefined}>
              {isSet(s.picture) ? <Layer name={s.picture} first={i === 0} /> : <Upload src={s.picture} first={i === 0} />}
              <span className="hs-veil" />
              <span className="hs-arch" />
              {isSet(s.picture) && <Layer name={s.picture} cut first={i === 0} />}
            </div>
          ) : null
        )}
      </div>

      <div className="hs-body wrap relative">
        <div className="hs-words" aria-live={playing && !rest ? "off" : "polite"}>
          {slides.map((s, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} className="hs-text" style={tint(s)} data-on={i === at || undefined} data-first={from === null || undefined} inert={i !== at}>
                <Title className="t-d1 opening-title">{s.href ? <Link href={s.href} prefetch={false} className="hs-link" {...over}>{words(s.title)}</Link> : words(s.title)}</Title>
                <p className="t-lead hs-line">{keep(s.text)}</p>
              </div>
            );
          })}
        </div>
      </div>
      {arrow("start")}
      {arrow("end")}
    </section>
  );
}
