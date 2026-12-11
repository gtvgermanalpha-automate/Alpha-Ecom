"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A row of cards that glides sideways without stopping and runs past the page
 * margin. It stands still while the pointer or keyboard focus is on it, and
 * can also be moved with the two arrows or by swiping. The cards are laid out
 * twice in a row, so when the first set has gone by the row jumps back unseen
 * and the movement never ends.
 */
export function Carousel({
  label,
  children,
  speed = 38,
  className,
}: {
  /** Names the carousel for screen readers, e.g. "Latest articles". */
  label: string;
  children: React.ReactNode;
  /** Pixels travelled per second. */
  speed?: number;
  className?: string;
}) {
  const slides = React.Children.toArray(children);
  const count = slides.length;
  const track = React.useRef<HTMLUListElement>(null);
  const held = React.useRef(false);
  const seen = React.useRef(false);
  /** After an arrow press the glide waits until the smooth scroll has finished. */
  const waitUntil = React.useRef(0);

  /** Width of one full set of cards, and the distance from one card to the next. */
  const metrics = React.useCallback(() => {
    const el = track.current;
    if (!el || el.children.length <= count) return null;
    const kids = Array.from(el.children) as HTMLElement[];
    const loop = kids[count].offsetLeft - kids[0].offsetLeft;
    const step = count > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : loop;
    return loop > 0 && step > 0 ? { el, loop, step } : null;
  }, [count]);

  React.useEffect(() => {
    const el = track.current;
    if (!el) return;
    const view = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
    });
    view.observe(el);
    return () => view.disconnect();
  }, []);

  // The glide: a little further every frame, back by one set once a whole set has passed.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    let pos = track.current?.scrollLeft ?? 0;
    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const m = metrics();
      if (m) {
        if (held.current || !seen.current || now < waitUntil.current) {
          // Standing still: keep in step with wherever the visitor has moved it.
          pos = m.el.scrollLeft;
        } else {
          pos += (speed * dt) / 1000;
          if (pos >= m.loop) pos -= m.loop;
          m.el.scrollLeft = pos;
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [speed, metrics]);

  const go = (dir: 1 | -1) => {
    const m = metrics();
    if (!m) return;
    // Step into the matching spot of the other set first, so there is always room to move.
    if (dir === -1 && m.el.scrollLeft < m.step) m.el.scrollLeft += m.loop;
    if (dir === 1 && m.el.scrollLeft > m.loop) m.el.scrollLeft -= m.loop;
    waitUntil.current = performance.now() + 900;
    m.el.scrollBy({ left: dir * m.step, behavior: "smooth" });
  };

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
            aria-label={`${i + 1} of ${count}`}
            className="carousel-slide"
          >
            {slide}
          </li>
        ))}
        {/* The second set, for the endless run. Hidden from screen readers and from the Tab key. */}
        {slides.map((slide, i) => (
          <li key={`again-${i}`} aria-hidden className="carousel-slide">
            {React.isValidElement<{ tabIndex?: number }>(slide) ? React.cloneElement(slide, { tabIndex: -1 }) : slide}
          </li>
        ))}
      </ul>

      <div className="mx-auto flex w-full max-w-[72.5rem] items-center justify-end gap-2.5 px-5 sm:px-6">
        <button type="button" onClick={() => go(-1)} aria-label="Previous" className="carousel-btn">
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next" className="carousel-btn carousel-btn-main">
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
