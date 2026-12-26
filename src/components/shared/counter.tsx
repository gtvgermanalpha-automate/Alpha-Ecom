"use client";

import * as React from "react";

/**
 * A figure that counts up the first time it scrolls into view. The real value is what the
 * server sends and what stays when scripts or motion are off; counting only happens when the
 * figure starts out below the window. Small figures ("10", "$1M+") do not count.
 */
export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.2,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const box = React.useRef<HTMLSpanElement>(null);
  const digits = React.useRef<HTMLSpanElement>(null);
  const text = value.toLocaleString("en-GB");

  React.useEffect(() => {
    const el = box.current;
    const out = digits.current;
    if (!el || !out || value < 20) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Holds the width of the final number, so nothing beside it moves.
        out.style.minWidth = `${out.offsetWidth}px`;
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / (duration * 1000));
          out.textContent = Math.round(value * (1 - Math.pow(1 - t, 4))).toLocaleString("en-GB");
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      out.textContent = value.toLocaleString("en-GB");
      out.style.minWidth = "";
    };
  }, [value, duration]);

  return (
    <span ref={box} className={className}>
      {prefix}
      <span ref={digits} className="inline-block text-right">
        {text}
      </span>
      {suffix}
    </span>
  );
}
