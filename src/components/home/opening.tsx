"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { FILMS, OPENING_CHAPTERS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { splitVoices } from "@/components/type/voices";

export type Chapter = { name: string; href: string };

/** The word of the headline each chapter of the film belongs to, in the order of the services. */
const CUES = [/marketing/i, /web|software|apps?\b/i, /stores?\b|shops?\b|commerce/i];

/**
 * The home page opens like a title sequence. The film is cut in three chapters, one per service,
 * and the headline follows it: the word for the chapter on screen is lit. Pointing at a word
 * takes the film there, and the word is a link to that service.
 */
export function Opening({
  headline,
  chapters,
  film = FILMS.opening.src,
  poster = FILMS.opening.poster,
  children,
}: {
  headline: string;
  chapters: Chapter[];
  film?: string;
  poster?: string;
  /** The line under the headline and the buttons. */
  children: React.ReactNode;
}) {
  const video = React.useRef<HTMLVideoElement>(null);
  const [active, setActive] = React.useState<number | null>(null);
  const bars = React.useRef<(HTMLElement | null)[]>([]);
  const cued = film === FILMS.opening.src;

  React.useEffect(() => {
    const el = video.current;
    if (!el || !cued) return;
    let next = 0;
    let bar: Animation | undefined;
    // Runs once per chapter: the line under the word is handed to the compositor for the time
    // the chapter has left, so nothing is computed while the film plays.
    const sync = () => {
      window.clearTimeout(next);
      const t = el.currentTime;
      const at = Math.min(Math.max(0, OPENING_CHAPTERS.findLastIndex((start) => t >= start - 0.02)), 2);
      const span = OPENING_CHAPTERS[at + 1] - OPENING_CHAPTERS[at];
      const done = Math.min(1, Math.max(0, (t - OPENING_CHAPTERS[at]) / span));
      const left = Math.max(60, (span * (1 - done) * 1000) / (el.playbackRate || 1));
      setActive(at);
      bar?.cancel();
      bar = bars.current[at]?.animate([{ transform: `scaleX(${done})` }, { transform: "scaleX(1)" }], { duration: left, fill: "forwards" });
      if (el.paused) bar?.pause();
      else next = window.setTimeout(sync, left + 20);
    };
    const rest = () => {
      window.clearTimeout(next);
      bar?.pause();
    };
    // "seeked" also comes when the film starts over.
    const starts = ["playing", "seeked"];
    const stops = ["pause", "waiting"];
    starts.forEach((name) => el.addEventListener(name, sync));
    stops.forEach((name) => el.addEventListener(name, rest));
    return () => {
      rest();
      bar?.cancel();
      starts.forEach((name) => el.removeEventListener(name, sync));
      stops.forEach((name) => el.removeEventListener(name, rest));
    };
  }, [cued]);

  const cue = (i: number) => {
    const el = video.current;
    if (!el || !cued || el.readyState < 1 || i === active) return;
    el.currentTime = OPENING_CHAPTERS[i] + 0.01;
  };

  const [first, second] = splitVoices(headline);
  const taken = new Set<number>();
  const words = (text: string) =>
    text.split(/(\s+)/).map((word, n) => {
      const i = CUES.findIndex((re, c) => !taken.has(c) && re.test(word));
      if (i < 0 || !chapters[i]) return <React.Fragment key={n}>{word}</React.Fragment>;
      taken.add(i);
      const [, name, tail] = /^(.*?)([.,;:!?]*)$/.exec(word)!;
      return (
        // Kept together, so a comma never starts the next line.
        <span key={n} className="whitespace-nowrap">
          <Link
            href={chapters[i].href}
            className={cn("chapter", active !== null && (active === i ? "is-on" : "is-off"))}
            onPointerEnter={(e) => e.pointerType === "mouse" && cue(i)}
            onFocus={() => cue(i)}
          >
            {name}
            <i
              ref={(node) => {
                bars.current[i] = node;
              }}
              aria-hidden
            />
          </Link>
          {tail}
        </span>
      );
    });

  return (
    <section className="opening under-header on-dark">
      <Film ref={video} src={film} poster={poster} fill priority sizes="100vw" className="opening-film" />
      <div className="opening-shade" aria-hidden />
      <div className="opening-gate" aria-hidden>
        <i />
        <i />
      </div>
      <div className="opening-copy">
        <h1 className="hero-title">
          <span className="rise">
            <span>{words(first)}</span>
          </span>{" "}
          {second ? (
            <span className="rise voice-serif" style={{ "--i": 1 } as React.CSSProperties}>
              <span>{words(second)}</span>
            </span>
          ) : null}
        </h1>
        <div className="opening-foot settle">{children}</div>
      </div>
    </section>
  );
}
