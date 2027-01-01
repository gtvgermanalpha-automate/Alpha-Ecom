"use client";

import Link from "next/link";
import * as React from "react";

import { keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";
import { direct } from "@/components/film/store";

type Slat = { href: string; name: string; line: string; film: FilmName; focus: string };

/** The five films side by side. The one pointed at, or reached with the keyboard, opens and plays. */
export function ServiceSlats({ items }: { items: Slat[] }) {
  const [open, setOpen] = React.useState(0);
  const [wide, setWide] = React.useState(true);

  React.useEffect(() => {
    const query = matchMedia("(width >= 1024px)");
    const read = () => setWide(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);
  // Only the open one plays; on phones they are full rows and the page decides.
  React.useEffect(() => direct(), [open, wide]);

  return (
    <ul className="sv-slats">
      {items.map((s, i) => (
        <li key={s.href} className="sv-slat" data-open={open === i || undefined} data-idle={(wide && open !== i) || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)} onFocus={() => setOpen(i)}>
          <Film name={s.film} fill focus={s.focus} sizes="(max-width: 1024px) 100vw, 60vw" />
          <div className="sv-slat-shade" aria-hidden />
          <div className="sv-slat-text">
            <h2 className="sv-slat-name t-h3"><Link href={s.href} className="after:absolute after:inset-0">{keep(s.name)}</Link></h2>
            <p className="sv-slat-line t-body mt-1.5 text-white/90"><span>{s.line}</span></p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Parcels on a conveyor. On large screens the section holds still and scrolling runs the belt
 * (CSS); elsewhere it is an ordinary row to swipe. A link reached with the keyboard is brought
 * into view by moving the page to where the belt shows it.
 */
export function Belt({ count, label, head, foot, children }: { count: number; label: string; head: React.ReactNode; foot?: React.ReactNode; children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null);
  const reach = (e: React.FocusEvent) => {
    const el = box.current;
    const parcel = (e.target as HTMLElement).closest<HTMLElement>(".sv-parcel");
    const row = parcel?.parentElement;
    if (!el || !parcel || !row || el.offsetHeight < innerHeight * 1.4) return;
    const r = parcel.getBoundingClientRect();
    if (r.left >= 0 && r.right <= innerWidth) return;
    const run = Math.max(1, row.offsetWidth - innerWidth);
    const at = Math.min(1, Math.max(0, (parcel.offsetLeft - (innerWidth - parcel.offsetWidth) / 2) / run));
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + at * (el.offsetHeight - innerHeight), behavior: "instant" });
  };
  return (
    <>
      <div ref={box} className="sv-belt" data-long={count > 4 || undefined} style={{ "--n": count } as React.CSSProperties}>
        <div className="sv-belt-in">
          <div className="wrap">{head}</div>
          <div className="sv-belt-view" role="group" aria-label={label} tabIndex={0} onFocus={reach}>{children}</div>
        </div>
      </div>
      {foot}
    </>
  );
}

type Answer = { slug: string; situation: string; panel: React.ReactNode };

/**
 * The problems visitors describe. Choosing one opens its answer in a circle from where it was
 * pressed; on phones the answer unfolds under the question. Links such as /solutions#launch-a-store
 * open the right one.
 */
export function ProblemStage({ items }: { items: Answer[] }) {
  const [open, setOpen] = React.useState(0);
  const [chosen, setChosen] = React.useState(false);
  const box = React.useRef<HTMLDivElement>(null);

  const choose = (i: number, x?: number, y?: number) => {
    const el = box.current;
    const fold = el?.querySelectorAll(".sv-stage-fold")[i]?.getBoundingClientRect();
    const head = el?.querySelectorAll(".sv-stage-head")[i]?.getBoundingClientRect();
    if (el && fold && head) {
      el.style.setProperty("--px", `${Math.round((x ?? fold.left) - fold.left)}px`);
      el.style.setProperty("--py", `${Math.round((y ?? head.top + head.height / 2) - fold.top)}px`);
    }
    setChosen(true);
    setOpen(i);
  };

  React.useEffect(() => {
    const byHash = (hash: string) => {
      const i = items.findIndex((s) => `#${s.slug}` === hash);
      if (i >= 0) setOpen(i);
      return i >= 0;
    };
    if (byHash(location.hash)) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }));
    const onHash = () => byHash(location.hash);
    // The menu moves between answers without a page load, which raises no hashchange.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (a && a.pathname === location.pathname && a.hash) byHash(a.hash);
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
      document.removeEventListener("click", onClick, true);
    };
  }, [items]);
  // Films behind closed answers stay still.
  React.useEffect(() => direct(), [open]);

  return (
    <div ref={box} className="sv-stage" style={{ "--n": items.length } as React.CSSProperties}>
      {items.map((s, i) => (
        <div key={s.slug} className="sv-stage-one">
          <span id={s.slug} className="sv-stage-anchor" />
          <h2 className="sv-stage-head">
            <button type="button" className="sv-stage-ask t-h3" aria-expanded={open === i} aria-controls={`answer-${s.slug}`} onClick={(e) => choose(i, e.detail ? e.clientX : undefined, e.detail ? e.clientY : undefined)}>
              {keep(s.situation)}
              <span className="sv-stage-dot" aria-hidden>
                <svg viewBox="0 0 20 20" className="w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10h14M11 4l6 6-6 6" /></svg>
              </span>
            </button>
          </h2>
          <div id={`answer-${s.slug}`} className="sv-stage-fold" data-open={open === i || undefined} data-chosen={chosen || undefined} data-idle={open !== i || undefined}>
            <div>{s.panel}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
