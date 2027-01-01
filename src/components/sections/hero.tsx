"use client";

import Link from "next/link";
import * as React from "react";

import { keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";

/** How long a slide stays up, in milliseconds. */
const STAY = 6500;

export type Slide = { title: string; text: string; href?: string; picture: FilmName | `/${string}` };

/**
 * The opening of the home page: one calm picture per slide, its caption in the middle and an arrow
 * at each end. It changes by itself, with the arrows or with a swipe. It waits while the pointer is
 * on the caption or an arrow, while the keyboard is in it and while it is out of view.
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

  // The other pictures load once the page itself has, and only then does it start to move.
  React.useEffect(() => {
    let id = 0;
    const start = () => {
      id = window.setTimeout(() => {
        setAll(true);
        setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      }, 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("load", start);
    };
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
    // Never open onto an empty frame: wait for the picture, but not for long.
    await new Promise((r) => requestAnimationFrame(r));
    const img = box.current?.querySelector<HTMLImageElement>(`[data-slide="${next}"] img`);
    if (img) await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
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
      aria-label="What Alpha does"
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
            <div key={i} data-slide={i} className="hs-pic" data-state={i === at ? "on" : i === from ? "out" : undefined} data-first={from === null || undefined}>
              <Film name={s.picture} fill priority={i === 0} now />
            </div>
          ) : null
        )}
      </div>
      <div className="hs-shade" aria-hidden />

      <div className="hs-body wrap relative">
        <div className="hs-words" aria-live={playing && !rest ? "off" : "polite"}>
          {slides.map((s, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} className="hs-text" data-on={i === at || undefined} data-first={from === null || undefined} inert={i !== at} {...over}>
                <Title className="t-d1 opening-title">{s.href ? <Link href={s.href} prefetch={false} className="hs-link">{keep(s.title)}</Link> : keep(s.title)}</Title>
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
