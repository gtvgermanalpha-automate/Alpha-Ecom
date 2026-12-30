"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { splitVoices } from "@/components/type/voices";

export type Chapter = { name: string; href: string };

/** The word of the headline each clip belongs to, in the order of the services. */
const CUES = [/marketing/i, /web|software|apps?\b/i];

/**
 * The home page opens like a title sequence. The marketing clip plays alone until a websites clip
 * is added in the dashboard; then the two take turns and the headline follows them: the word for
 * the clip on screen is lit. Pointing at a word takes the film there, and the word is a link to
 * that service.
 */
export function Opening({
  headline,
  chapters,
  second,
  children,
}: {
  headline: string;
  chapters: Chapter[];
  /** The clip that follows the marketing clip. */
  second?: string;
  /** The line under the headline and the buttons. */
  children: React.ReactNode;
}) {
  const videos = React.useRef<(HTMLVideoElement | null)[]>([]);
  const bars = React.useRef<(HTMLElement | null)[]>([]);
  /** The clip whose turn it is, and the one on screen: the last picture stays until the next clip rolls. */
  const [turn, setTurn] = React.useState(0);
  const [shown, setShown] = React.useState(0);
  const [active, setActive] = React.useState<number | null>(null);
  const [broken, setBroken] = React.useState(false);
  const paired = Boolean(second) && !broken;

  React.useEffect(() => {
    if (!paired) return;
    let bar: Animation | undefined;
    const offs = videos.current.map((el, i) => {
      if (!el) return;
      // The line under the word is handed to the compositor for the time the clip has left, so
      // nothing is computed while the film plays.
      const roll = () => {
        const span = el.duration || 4;
        const done = Math.min(1, el.currentTime / span);
        setShown(i);
        setActive(i);
        bar?.cancel();
        bar = bars.current[i]?.animate([{ transform: `scaleX(${done})` }, { transform: "scaleX(1)" }], {
          duration: Math.max(60, (span - el.currentTime) * 1000),
          fill: "forwards",
        });
      };
      const rest = () => bar?.pause();
      const next = () => setTurn(1 - i);
      // A clip that cannot be played is left out, and the marketing clip carries on alone.
      const fail = () => {
        if (i === 0 || !el.getAttribute("src")) return;
        setBroken(true);
        setTurn(0);
        setShown(0);
        setActive(null);
      };
      const on = { playing: roll, pause: rest, waiting: rest, ended: next, error: fail };
      Object.entries(on).forEach(([name, fn]) => el.addEventListener(name, fn));
      return () => Object.entries(on).forEach(([name, fn]) => el.removeEventListener(name, fn));
    });
    return () => {
      bar?.cancel();
      offs.forEach((off) => off?.());
    };
  }, [paired]);

  const cue = (i: number) => {
    const el = videos.current[i];
    if (!paired || !el || i === active) return;
    if (el.readyState > 0) el.currentTime = 0;
    setTurn(i);
  };

  const [opens, closes] = splitVoices(headline);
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
      <Film
        ref={(el) => {
          videos.current[0] = el;
        }}
        src={FILMS.opening.src}
        poster={FILMS.opening.poster}
        fill
        priority
        loop={!paired}
        hold={turn !== 0}
        className="opening-film"
      />
      {paired ? (
        <Film
          ref={(el) => {
            videos.current[1] = el;
          }}
          src={second}
          fill
          loop={false}
          hold={turn !== 1}
          className={cn("opening-film", shown !== 1 && "is-waiting")}
        />
      ) : null}
      <div className="opening-shade" aria-hidden />
      <div className="opening-gate" aria-hidden>
        <i />
        <i />
      </div>
      <div className="opening-copy">
        <h1 className="hero-title">
          <span className="rise">
            <span>{words(opens)}</span>
          </span>{" "}
          {closes ? (
            <span className="rise voice-serif" style={{ "--i": 1 } as React.CSSProperties}>
              <span>{words(closes)}</span>
            </span>
          ) : null}
        </h1>
        <div className="opening-foot settle">{children}</div>
      </div>
    </section>
  );
}
