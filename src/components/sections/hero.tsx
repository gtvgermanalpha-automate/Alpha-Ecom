"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Code2, Megaphone, Pause, Play, ShoppingCart, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { categories, hero, type Category, type CategoryKey } from "@/lib/content";
import { RichInline } from "@/components/shared/rich-text";

/**
 * The headline of a slide, one entry per rendered line; the last line takes
 * the accent tone. An area without its own headline gets the shared opening
 * line with the area's name under it, as before per-area headlines existed.
 */
function titleLines(slide: Category): string[] {
  const text = slide.heroTitle.trim()
    ? slide.heroTitle
    : `${hero.titleLead}\n${slide.name}${hero.titleTail ? ` ${hero.titleTail}` : ""}`;
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// Background clip (1080p, muted), its still frame and the tile icon for each service area.
const MEDIA: Record<CategoryKey, { video: string; poster: string; icon: LucideIcon }> = {
  ecommerce: { video: "/videos/hero-ecommerce-hd.mp4", poster: "/videos/posters/hero-ecommerce-hd.jpg", icon: ShoppingCart },
  marketing: { video: "/videos/hero-marketing.mp4", poster: "/images/hero-marketing.jpg", icon: Megaphone },
  software: { video: "/videos/hero-software.mp4", poster: "/images/hero-software.jpg", icon: Code2 },
};

// Used only when a slide has no clip to wait for (it failed to load or could not autoplay).
const SLIDE_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;

// Clips play a little faster than real time, so a full round of the three areas takes under half a minute.
const CLIP_RATE = 1.25;

// Length of the cross-fade between two clips, in real seconds. Keep in step with `.hero-video` in globals.css.
const XFADE_S = 0.8;

// Progress ring around the pause button.
const RING_R = 22;
const RING_LENGTH = 2 * Math.PI * RING_R;

/**
 * Home hero: a full-bleed video stage with one slide per service area. The
 * headline names the area, the tiles along the bottom switch between them and
 * the active tile fills with the brand colour.
 *
 * Every clip stays mounted. Shortly before the clip on show ends, the next one
 * starts playing underneath and the two cross-fade, so there is no pause and no
 * hard cut between them. The pause button holds the clip and the slide.
 */
export function Hero() {
  const slides = categories;
  const many = slides.length > 1;
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const reduce = useReducedMotion();
  const active = slides[index];

  const videos = React.useRef<(HTMLVideoElement | null)[]>([]);
  // Clips that have a frame to show, and clips that could not play (those slides use the still and a timer).
  const [ready, setReady] = React.useState<Record<string, boolean>>({});
  const [failed, setFailed] = React.useState<Record<string, boolean>>({});
  const markReady = React.useCallback((key: string) => setReady((r) => (r[key] ? r : { ...r, [key]: true })), []);
  const markFailed = React.useCallback((key: string) => setFailed((f) => (f[key] ? f : { ...f, [key]: true })), []);
  const waitingOnClip = !reduce && !failed[active.key];

  const next = React.useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);

  // A slide may only be left once, however many signals say its clip is over.
  const left = React.useRef(false);
  React.useEffect(() => {
    left.current = false;
  }, [index]);
  const advance = React.useCallback(() => {
    if (left.current) return;
    left.current = true;
    next();
  }, [next]);

  // A clip can have loaded before the page's scripts were ready, in which case its event was missed.
  React.useEffect(() => {
    videos.current.forEach((video, i) => {
      if (video && video.readyState >= 2) markReady(slides[i].key);
    });
  }, [slides, markReady]);

  // Slides without a working clip move on a timer instead.
  React.useEffect(() => {
    if (!playing || reduce || !many || waitingOnClip) return;
    const id = window.setTimeout(advance, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [playing, reduce, many, waitingOnClip, advance, index]);

  // On a change of slide: the new clip starts from its beginning; the one being left keeps
  // running until the cross-fade has covered it, then stops and rewinds for its next turn.
  const firstSlide = React.useRef(true);
  React.useEffect(() => {
    const incoming = videos.current[index];
    if (firstSlide.current) firstSlide.current = false;
    else if (incoming) incoming.currentTime = 0;
    const settle = window.setTimeout(() => {
      videos.current.forEach((video, i) => {
        if (!video || i === index) return;
        video.pause();
        video.currentTime = 0;
      });
    }, XFADE_S * 1000 + 120);
    return () => window.clearTimeout(settle);
  }, [index]);

  // Play or hold the clip on show.
  React.useEffect(() => {
    const video = videos.current[index];
    if (!video || !waitingOnClip) return;
    video.defaultPlaybackRate = CLIP_RATE;
    video.playbackRate = CLIP_RATE;
    if (!playing) {
      video.pause();
      return;
    }
    // Already finished before the page's scripts were ready: move on, do not replay it.
    if (video.ended && many) {
      advance();
      return;
    }
    const key = active.key;
    video.play().catch((err: unknown) => {
      // Autoplay refused by the browser: do not leave the slide stuck on a still frame.
      if (err instanceof DOMException && err.name === "NotAllowedError") markFailed(key);
    });
  }, [playing, index, waitingOnClip, many, active.key, advance, markFailed]);

  // Hand over to the next slide XFADE_S before the clip ends, so the two clips overlap.
  React.useEffect(() => {
    const video = videos.current[index];
    if (!video || !waitingOnClip || !many || !playing) return;
    let timer = 0;
    const remaining = () => (video.duration - video.currentTime) / (video.playbackRate || 1);
    const schedule = () => {
      window.clearTimeout(timer);
      if (!(video.duration > 0) || video.paused) return;
      timer = window.setTimeout(handOver, Math.max(0, remaining() - XFADE_S) * 1000);
    };
    const handOver = () => {
      // The clip's own clock decides; a timer can run early if playback stalled.
      if (remaining() > XFADE_S + 0.12) return schedule();
      // Overlap only when the next clip can start at once. If it cannot, this clip plays
      // to its last frame and its `ended` event moves on.
      const upcoming = videos.current[(index + 1) % slides.length];
      if (upcoming && upcoming.readyState >= 3) advance();
    };
    const onPause = () => window.clearTimeout(timer);
    video.addEventListener("playing", schedule);
    video.addEventListener("ratechange", schedule);
    video.addEventListener("seeked", schedule);
    video.addEventListener("pause", onPause);
    if (!video.paused && video.readyState > 2) schedule();
    // Backstop for a missed `ended` event: check once a second.
    const watch = window.setInterval(() => {
      if (video.ended) advance();
    }, 1000);
    return () => {
      window.clearTimeout(timer);
      window.clearInterval(watch);
      video.removeEventListener("playing", schedule);
      video.removeEventListener("ratechange", schedule);
      video.removeEventListener("seeked", schedule);
      video.removeEventListener("pause", onPause);
    };
  }, [index, waitingOnClip, many, playing, slides.length, advance]);

  // The ring around the pause button follows the clip (or the fallback timer).
  // It is drawn straight to the SVG each frame, so the page does not re-render.
  const ringRef = React.useRef<SVGCircleElement>(null);
  React.useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const slideStart = performance.now();
    let frame = 0;
    const draw = () => {
      const video = videos.current[index];
      let progress = 0;
      if (waitingOnClip && video && video.duration > 0) {
        // The slide ends when the cross-fade begins, a little before the clip's last frame.
        const shown = many ? Math.max(0.1, video.duration - XFADE_S * (video.playbackRate || 1)) : video.duration;
        progress = video.currentTime / shown;
      } else if (!waitingOnClip && playing && !reduce) progress = (performance.now() - slideStart) / SLIDE_MS;
      ring.style.strokeDashoffset = String(RING_LENGTH * (1 - Math.min(1, Math.max(0, progress))));
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [index, waitingOnClip, playing, reduce, many]);

  return (
    <section
      className="under-header on-dark relative isolate overflow-hidden bg-petrol-900 text-white"
      aria-roledescription="carousel"
      aria-label="What we do"
    >
      <div className="absolute inset-0 -z-10" aria-hidden>
        {/* Still frames: shown until a slide's clip has a frame of its own, or instead of it
            (reduced motion, or a clip that could not play). */}
        {slides.map((slide, i) => (
          <Image
            key={slide.key}
            src={slide.heroPoster || MEDIA[slide.key].poster}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700 ease-out",
              i === index && !(ready[slide.key] && waitingOnClip) ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        {/* One clip per slide, all mounted, so a change of slide is only a change of opacity. */}
        {reduce
          ? null
          : slides.map((slide, i) => {
              const upcoming = i === (index + 1) % slides.length;
              return (
                <video
                  key={slide.key}
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  className={cn(
                    "hero-video absolute inset-0 size-full object-cover",
                    i === index && ready[slide.key] && !failed[slide.key] && "is-active"
                  )}
                  src={slide.heroVideo || MEDIA[slide.key].video}
                  autoPlay={i === 0}
                  muted
                  // With a single slide there is nothing to move on to, so that clip loops.
                  loop={!many}
                  playsInline
                  // The clip on show and the one after it load fully; the rest wait their turn.
                  preload={i === index || upcoming ? "auto" : "metadata"}
                  onLoadedMetadata={(e) => {
                    e.currentTarget.playbackRate = CLIP_RATE;
                  }}
                  onLoadedData={() => markReady(slide.key)}
                  onEnded={() => {
                    if (i === index) advance();
                  }}
                  onError={() => markFailed(slide.key)}
                />
              );
            })}
        {/* No colour wash over the footage. Only the reference's faint neutral shade:
            darkest at the left edge behind the copy, gone by 72% across, plus a
            soft foot under the tiles. */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,94,103,0.18), rgba(10,94,103,0.18)), linear-gradient(90deg, rgba(4,29,39,0.54) 0%, rgba(4,29,39,0.16) 48%, rgba(4,29,39,0) 72%), linear-gradient(0deg, rgba(4,29,39,0.72) 0%, rgba(4,29,39,0) 54%)",
          }}
        />
      </div>

      {/* Laid out like the reference: the banner ends at the bottom of the window (2.5rem is
          the announcement bar above), the copy is centred between the header and the tiles,
          and on a desktop the tiles stand 6rem above the banner's foot. */}
      <div className="hero-frame flex min-h-[min(68rem,calc(100svh-var(--header-h)-2.5rem))] flex-col pb-10 lg:pb-24">
        <div className="hero-copy flex max-w-[36rem] flex-1 flex-col justify-center pb-10 pt-[2.875rem]">
          <h1 className="hero-title text-white">
            {/* A line keyed by its text only moves when the next slide's line differs,
                so a shared opening line stands still while the rest rotates. */}
            {titleLines(active).map((line, i, lines) => (
              <span key={i} className="block overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={line}
                    className={cn("inline-block", i === lines.length - 1 && "tone-accent-dark")}
                    initial={reduce ? { opacity: 0 } : { y: "0.45em", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={
                      reduce
                        ? { opacity: 0, transition: { duration: 0.08 } }
                        : { y: "-0.3em", opacity: 0, transition: { duration: 0.14 } }
                    }
                    transition={{ duration: reduce ? 0.12 : 0.32, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </AnimatePresence>
              </span>
            ))}
          </h1>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.key}
              className="mt-[1.125rem] max-w-[28.5rem] text-lg font-medium leading-[1.3333] tracking-[-0.5px] text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <RichInline text={active.heroText.trim() || active.description} light />
            </motion.p>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex h-14 items-center gap-3 key-light rounded-xl bg-white pl-5 pr-4 text-base font-medium text-midnight transition-[background-color,transform] duration-200 ease-out hover:bg-white/90 active:scale-[0.97]"
            >
              {hero.primaryCta.label}
              <span className="arrow-badge bg-accent-fill text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
            <Link
              href={active.href}
              className="group inline-flex h-14 items-center gap-3 glass-edge rounded-xl bg-petrol-900/70 pl-5 pr-4 text-base font-medium text-white backdrop-blur-sm transition-[background-color,transform] duration-200 ease-out hover:bg-petrol-900 active:scale-[0.97]"
            >
              {hero.exploreLabel}
              <span className="arrow-badge bg-accent-fill text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Slide tiles */}
        <div className="flex items-center justify-between gap-3">
          <div role="tablist" aria-label="Choose a service area" className="grid flex-1 grid-cols-3 gap-2 xl:flex xl:max-w-[46rem] xl:gap-4">
            {slides.map((slide, i) => {
              const selected = i === index;
              const TileIcon = MEDIA[slide.key].icon;
              return (
                <button
                  key={slide.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "hero-tile group relative flex min-h-[5.5rem] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-lg border p-2.5 text-left sm:p-3.5 xl:basis-0",
                    selected
                      ? "border-habanero/70 bg-accent-fill text-white xl:grow-[1.45]"
                      : "border-white/20 bg-petrol-900/60 text-white backdrop-blur-md hover:border-white/35 hover:bg-petrol-900/75 xl:grow"
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-md bg-white transition-colors duration-300",
                        selected ? "text-habanero-600" : "text-midnight"
                      )}
                    >
                      <TileIcon className="size-4" aria-hidden />
                    </span>
                    <ChevronRight
                      className={cn(
                        "size-4 transition-transform duration-200 group-hover:translate-x-0.5",
                        selected ? "text-white" : "text-white/50"
                      )}
                      aria-hidden
                    />
                  </span>
                  {/* Each word stays whole, so "E-Commerce" never splits at its hyphen on a narrow tile. */}
                  <span className="mt-2 text-[0.8125rem] leading-tight sm:text-base">
                    {slide.name.split(" ").map((word, w) => (
                      <React.Fragment key={word}>
                        {w ? " " : null}
                        <span className="whitespace-nowrap">{word}</span>
                      </React.Fragment>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Pause / play, ringed by how much of the current clip has played */}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slides" : "Play slides"}
            className="relative hidden size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-petrol-900/35 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/15 sm:grid"
          >
            <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="24" cy="24" r={RING_R} fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
              <circle
                ref={ringRef}
                cx="24"
                cy="24"
                r={RING_R}
                fill="none"
                stroke="var(--habanero)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={RING_LENGTH}
                strokeDashoffset={RING_LENGTH}
              />
            </svg>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4 translate-x-px" aria-hidden />}
          </button>
        </div>
      </div>
    </section>
  );
}
