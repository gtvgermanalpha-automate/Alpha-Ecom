"use client";

import "@/styles/company.css";

import * as React from "react";

type Part = { id: string; text: string };

/**
 * Contents of a long read. The part on screen is marked, and a parcel along the top edge of the
 * window shows how far through the text (`of`) the reader is.
 */
export function ReadingRail({ parts, of, title, minutes }: { parts: Part[]; of: string; title: string; minutes?: number }) {
  const [now, setNow] = React.useState(-1);
  const [left, setLeft] = React.useState<number | null>(null);
  const belt = React.useRef<HTMLDivElement>(null);
  const list = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const text = document.getElementById(of);
      if (!text || !belt.current) return;
      const box = text.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.4 - box.top) / Math.max(1, box.height - innerHeight * 0.4)));
      belt.current.style.setProperty("--p", p.toFixed(4));
      belt.current.dataset.on = String(p > 0 && box.bottom > 0);
      if (minutes) setLeft(Math.ceil((1 - p) * minutes));
      let at = -1;
      parts.forEach((x, i) => {
        const el = document.getElementById(x.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.35) at = i;
      });
      setNow(at);
    };
    const ask = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [parts, of, minutes]);

  // Long contents scroll inside their own box, so the marked part stays in view.
  React.useEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>('[data-state="on"]');
    if (box && el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 });
  }, [now]);

  return (
    <>
      <div ref={belt} className="belt" aria-hidden><div className="belt-line" /><div className="belt-box" /></div>
      {parts.length > 1 ? (
        <>
          <details className="ask mb-10 lg:hidden">
            <summary><span className="font-[560]">{title}</span><span className="cross" aria-hidden /></summary>
            <ol className="pb-5">{parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="t-body block py-2 text-body">{p.text}</a></li>)}</ol>
          </details>
          <div className="sticky top-24 hidden lg:block">
            <p className="flex items-baseline justify-between gap-4 pb-4 pr-2">
              <span className="font-display text-[1.375rem] font-[500] tracking-[-0.025em]">{title}</span>
              {minutes ? <span className="t-small num text-body">{left === 0 ? "Finished" : `${left ?? minutes} min left`}</span> : null}
            </p>
            <nav ref={list} aria-label={title} className="no-bar relative max-h-[calc(100dvh-13rem)] overflow-y-auto">
              <ol className="rail-list t-small">
                {parts.map((p, i) => <li key={p.id}><a href={`#${p.id}`} data-state={i === now ? "on" : i < now ? "past" : undefined} aria-current={i === now ? "location" : undefined}>{p.text}</a></li>)}
              </ol>
            </nav>
          </div>
        </>
      ) : null}
    </>
  );
}
