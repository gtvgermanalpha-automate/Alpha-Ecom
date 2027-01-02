"use client";

import * as React from "react";

import { Film } from "@/components/film/film";

export type SwipeStep = { title: string; text: React.ReactNode };

/** One stretch of the same conveyor per step, so a swipe looks like the line moving on. */
const PICTURES = ["/films/line-5.jpg", "/films/line-2.jpg", "/films/line-6.jpg", "/films/line-3.jpg"] as const;

/**
 * A full-screen panel that stays put while its picture swipes sideways, one step at a time, as the
 * page is scrolled. A step can also be pressed, or swiped by finger. `children` go above and below
 * the list of steps.
 */
export function SwipeScene({ steps, head, foot }: { steps: SwipeStep[]; head: React.ReactNode; foot: React.ReactNode }) {
  const n = steps.length;
  const [at, setAt] = React.useState(0);
  const [near, setNear] = React.useState(false);
  const run = React.useRef<HTMLDivElement>(null);
  const panel = React.useRef<HTMLElement>(null);
  const down = React.useRef<{ x: number; y: number } | null>(null);

  // The stretch of page below the panel decides the step. The other pictures load as it comes near.
  React.useEffect(() => {
    const el = run.current;
    const box = panel.current;
    if (!el || !box) return;
    const read = () => {
      const long = el.offsetHeight;
      if (!long) return;
      const gone = window.innerHeight - el.getBoundingClientRect().top;
      setAt(Math.min(n - 1, Math.max(0, Math.floor((gone / long) * n))));
    };
    const eye = new IntersectionObserver(([e]) => {
      window.removeEventListener("scroll", read);
      if (!e.isIntersecting) return;
      setNear(true);
      read();
      window.addEventListener("scroll", read, { passive: true });
    }, { rootMargin: "60% 0px" });
    eye.observe(box);
    return () => {
      eye.disconnect();
      window.removeEventListener("scroll", read);
    };
  }, [n]);

  /** Moves the page to where that step sits, so the scroll and the picture always agree. */
  const go = (to: number) => {
    const el = run.current;
    const next = Math.min(n - 1, Math.max(0, to));
    if (!el?.offsetHeight) return setAt(next);
    const top = window.scrollY + el.getBoundingClientRect().top - window.innerHeight + ((next + 0.5) / n) * el.offsetHeight;
    window.scrollTo({ top });
  };

  return (
    <>
      <article
        ref={panel}
        className="scene"
        onPointerDown={(e) => { down.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => {
          const d = down.current;
          down.current = null;
          if (!d) return;
          const x = e.clientX - d.x;
          if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(e.clientY - d.y) * 1.4) go(at + (x < 0 ? 1 : -1));
        }}
        onPointerCancel={() => { down.current = null; }}
      >
        <div className="scene-in swipe on-stone text-ink">
          <div className="swipe-window">
            <div className="swipe-track" style={{ translate: `${-at * 100}% 0` }}>
              {steps.map((s, i) => (
                <div key={s.title} className="swipe-pic">{i === 0 || near ? <Film name={PICTURES[i % PICTURES.length]} fill now={near} focus="42% 50%" /> : null}</div>
              ))}
            </div>
          </div>
          <div className="scene-text wrap relative flex h-full items-end justify-end pb-[clamp(1.25rem,6svh,4.5rem)] pt-[calc(var(--head)+1rem)]">
            <div className="scene-card">
              {head}
              <ul className="swipe-steps mt-5">
                {steps.map((s, i) => (
                  <li key={s.title} data-on={i === at || undefined}>
                    <button type="button" aria-expanded={i === at} onClick={() => go(i)} className="flex w-full items-center justify-between gap-4 py-2.5 text-left font-[540] transition-colors hover:text-steel">
                      {s.title}
                      <span className="swipe-dot" aria-hidden />
                    </button>
                    <div className="swipe-text"><p className="t-body text-body">{s.text}</p></div>
                  </li>
                ))}
              </ul>
              {foot}
            </div>
          </div>
        </div>
      </article>
      <div ref={run} className="swipe-run" style={{ "--steps": n } as React.CSSProperties} aria-hidden />
    </>
  );
}
