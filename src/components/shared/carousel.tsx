"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

const two = (n: number) => String(n).padStart(2, "0");

/**
 * A row of cards that slides sideways. It runs past the page margin on the
 * right, moves on by one card every few seconds, and can be driven with the
 * arrows, by swiping, or with the keyboard. It waits while the pointer or
 * keyboard focus is on it, and it has its own pause button.
 */
export function Carousel({
  label,
  children,
  interval = 5000,
  className,
}: {
  /** Names the carousel for screen readers, e.g. "Latest articles". */
  label: string;
  children: React.ReactNode;
  /** Milliseconds between automatic moves. */
  interval?: number;
  className?: string;
}) {
  const slides = React.Children.toArray(children);
  const track = React.useRef<HTMLUListElement>(null);
  const held = React.useRef(false);
  const seen = React.useRef(false);
  const [playing, setPlaying] = React.useState(true);
  const [pos, setPos] = React.useState({ index: 0, progress: 0, thumb: 1, atStart: true, atEnd: false });

  /** Distance from one card to the next. */
  const step = React.useCallback(() => {
    const el = track.current;
    if (!el) return 0;
    const [a, b] = Array.from(el.children) as HTMLElement[];
    return a && b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
  }, []);

  const measure = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const by = step() || 1;
    setPos({
      index: Math.min(slides.length - 1, Math.round(el.scrollLeft / by)),
      progress: max > 0 ? el.scrollLeft / max : 0,
      thumb: el.scrollWidth ? Math.min(1, el.clientWidth / el.scrollWidth) : 1,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
    });
  }, [slides.length, step]);

  React.useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sizes = new ResizeObserver(measure);
    sizes.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
    });
    view.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      sizes.disconnect();
      view.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const go = React.useCallback(
    (dir: 1 | -1) => {
      const el = track.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      // Past the last card it runs back to the first.
      if (dir === 1 && el.scrollLeft >= max - 2) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: dir * step(), behavior: "smooth" });
    },
    [step]
  );

  React.useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (held.current || !seen.current || document.hidden) return;
      go(1);
    }, interval);
    return () => window.clearInterval(timer);
  }, [playing, interval, go]);

  const hold = (on: boolean) => () => {
    held.current = on;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("carousel", className)}
      onPointerEnter={hold(true)}
      onPointerLeave={hold(false)}
      onFocusCapture={hold(true)}
      onBlurCapture={hold(false)}
    >
      <ul ref={track} className="carousel-track">
        {slides.map((slide, i) => (
          <li
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="carousel-slide"
          >
            {slide}
          </li>
        ))}
      </ul>

      <div className="mx-auto flex w-full max-w-[72.5rem] items-center gap-4 px-5 sm:gap-6 sm:px-6">
        <p className="shrink-0 text-sm font-semibold tabular-nums text-navy" aria-hidden>
          {two(pos.index + 1)}
          <span className="px-1.5 text-navy/30">/</span>
          <span className="text-navy/45">{two(slides.length)}</span>
        </p>

        <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-navy/10" aria-hidden>
          <span
            className="absolute inset-y-0 left-0 rounded-full bg-habanero transition-[translate] duration-300 ease-out"
            style={{ width: `${pos.thumb * 100}%`, translate: `${(pos.progress * (1 - pos.thumb) * 100) / (pos.thumb || 1)}% 0` }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause the carousel" : "Play the carousel"}
            className="carousel-btn"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <button type="button" onClick={() => go(-1)} disabled={pos.atStart} aria-label="Previous" className="carousel-btn">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next" className="carousel-btn carousel-btn-main">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
