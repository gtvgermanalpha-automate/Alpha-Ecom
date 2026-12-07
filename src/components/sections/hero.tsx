"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { hero, marketplaces, platforms } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { EqualLogo } from "@/components/shared/equal-logo";

// Full-bleed photo behind each platform's slide.
const SLIDE_IMAGES: Record<string, string> = {
  amazon: "/images/case-home.jpg",
  ebay: "/images/case-vintage.jpg",
  etsy: "/images/case-handmade.jpg",
  onbuy: "/images/case-warehouse.jpg",
  "tiktok-shop": "/images/case-beauty.jpg",
  shopify: "/images/case-tech.jpg",
};
const FALLBACK_IMAGE = "/images/case-warehouse.jpg";

// Background clip per platform (720p, muted, looping). The photo above is its poster.
const SLIDE_VIDEOS: Record<string, string> = {
  amazon: "/videos/hero-amazon.mp4",
  ebay: "/videos/hero-ebay.mp4",
  etsy: "/videos/hero-etsy.mp4",
  onbuy: "/videos/hero-onbuy.mp4",
  "tiktok-shop": "/videos/hero-tiktok-shop.mp4",
  shopify: "/videos/hero-shopify.mp4",
};
// Used only when a slide has no clip to wait for (it failed to load or could not autoplay).
const SLIDE_MS = 8000;
const EASE = [0.22, 1, 0.36, 1] as const;

// Hero clips play faster than real time so a new visitor sees every platform sooner:
// at 1.75x the six slides average about 7.5 seconds each (a full round is ~45s, not ~79s).
const CLIP_RATE = 1.75;

// Each clip dips to black as it ends and lifts out of black as the next begins.
// Length of each half of that dip, in real seconds.
const FADE_S = 0.6;

// Progress ring around the pause button.
const RING_R = 22;
const RING_LENGTH = 2 * Math.PI * RING_R;

/**
 * Home hero: a full-bleed video stage. Each selling platform is one slide —
 * the headline names it, the tiles along the bottom switch between them and
 * the active tile fills with the brand colour. Each slide lasts exactly as
 * long as its clip, then the next one starts; the pause button holds both.
 */
export function Hero() {
  const slides = (platforms.length ? platforms : marketplaces).slice(0, 6);
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const reduce = useReducedMotion();
  const active = slides[index];

  const activeVideo = reduce ? undefined : SLIDE_VIDEOS[active.slug];
  // Slug of a slide whose clip could not play; that slide falls back to the timer.
  const [failedSlug, setFailedSlug] = React.useState<string | null>(null);
  const waitingOnClip = Boolean(activeVideo) && failedSlug !== active.slug;
  const upcoming = slides[(index + 1) % slides.length];
  const nextVideo = reduce || slides.length < 2 ? undefined : SLIDE_VIDEOS[upcoming.slug];

  const next = React.useCallback(() => setIndex((i) => (i + 1) % slides.length), [slides.length]);

  // A slide may only be left once, however many signals say its clip has ended.
  const left = React.useRef(false);
  React.useEffect(() => {
    left.current = false;
  }, [index]);
  const advance = React.useCallback(() => {
    if (left.current) return;
    left.current = true;
    next();
  }, [next]);

  // Each slide lasts exactly as long as its clip: the clip plays once and its
  // `ended` event moves to the next slide, so no footage ever repeats.
  // The timer below only runs for a slide that has no working clip.
  React.useEffect(() => {
    if (!playing || reduce || slides.length < 2 || waitingOnClip) return;
    const id = window.setTimeout(advance, SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [playing, reduce, slides.length, waitingOnClip, advance, index]);

  // Black dip between clips. The overlay's opacity is a CSS transition (FADE_S long), so
  // it stays smooth whatever else the page is doing:
  //  - when a clip starts playing, the overlay clears (the clip lifts out of black);
  //  - a timer set from the clip's remaining time turns it black FADE_S before the end.
  // It then stays black until the next clip is actually playing, which hides the swap.
  const fadeRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const fade = fadeRef.current;
    if (!fade) return;
    const video = videoRef.current;
    if (!waitingOnClip || !video) {
      fade.style.opacity = "0"; // no clip on this slide: never leave the stage black
      return;
    }
    let timer = 0;
    const scheduleDip = () => {
      window.clearTimeout(timer);
      if (!(video.duration > 0) || video.paused || slides.length < 2) return;
      const remaining = (video.duration - video.currentTime) / (video.playbackRate || 1);
      timer = window.setTimeout(() => {
        fade.style.opacity = "1";
      }, Math.max(0, remaining - FADE_S - 0.1) * 1000); // a touch early, so it is fully black at the cut
    };
    const onPlaying = () => {
      fade.style.opacity = "0";
      scheduleDip();
    };
    const onPause = () => {
      window.clearTimeout(timer);
      // Paused by the visitor part-way through the dip: show the frame again.
      // (A clip also reports "pause" when it ends; that one stays black.)
      if (!video.ended) fade.style.opacity = "0";
    };
    video.addEventListener("playing", onPlaying);
    video.addEventListener("ratechange", scheduleDip);
    video.addEventListener("pause", onPause);
    if (!video.paused && video.readyState > 2) onPlaying(); // already running when this attached
    return () => {
      window.clearTimeout(timer);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("ratechange", scheduleDip);
      video.removeEventListener("pause", onPause);
    };
  }, [index, waitingOnClip, slides.length]);

  // The pause button also holds the clip, so nothing on the stage moves while paused.
  const videoRef = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultPlaybackRate = CLIP_RATE;
    video.playbackRate = CLIP_RATE;
    if (!playing) {
      video.pause();
      return;
    }
    // Already finished before the page's scripts were ready: move on, do not replay it.
    if (video.ended && slides.length > 1) {
      advance();
      return;
    }
    const slug = active.slug;
    video.play().catch((err: unknown) => {
      // Autoplay refused by the browser: do not leave the slide stuck on a still frame.
      if (err instanceof DOMException && err.name === "NotAllowedError") setFailedSlug(slug);
    });
    // Backstop for a missed `ended` event (a short clip can finish before the page
    // has finished loading its scripts): check once a second.
    if (slides.length < 2) return;
    const watch = window.setInterval(() => {
      if (video.ended) advance();
    }, 1000);
    return () => window.clearInterval(watch);
  }, [playing, index, active.slug, slides.length, advance]);

  // The ring around the pause button follows the clip (or the fallback timer).
  // It is drawn straight to the SVG each frame, so the page does not re-render.
  const ringRef = React.useRef<SVGCircleElement>(null);
  React.useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const slideStart = performance.now();
    let frame = 0;
    const draw = () => {
      const video = videoRef.current;
      let progress = 0;
      if (waitingOnClip && video && video.duration > 0) progress = video.currentTime / video.duration;
      else if (!waitingOnClip && playing && !reduce) progress = (performance.now() - slideStart) / SLIDE_MS;
      ring.style.strokeDashoffset = String(RING_LENGTH * (1 - Math.min(1, Math.max(0, progress))));
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [index, waitingOnClip, playing, reduce]);

  const select = (i: number) => setIndex(i);

  return (
    <section
      className="on-dark relative isolate overflow-hidden bg-navy-900 text-white"
      aria-roledescription="carousel"
      aria-label="Platforms we manage"
    >
      {/* Photos: all stacked, only the active one is visible */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {slides.map((m, i) => (
          <Image
            key={m.slug}
            src={SLIDE_IMAGES[m.slug] ?? FALLBACK_IMAGE}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700 ease-out",
              i === index ? "opacity-100" : "opacity-0"
            )}
          />
        ))}
        {/* Only the active slide's clip is mounted, so one video downloads at a time.
            Visitors who prefer reduced motion keep the still photo. */}
        {activeVideo ? (
          <video
            key={activeVideo}
            ref={videoRef}
            className="hero-video absolute inset-0 size-full object-cover"
            src={activeVideo}
            poster={SLIDE_IMAGES[active.slug] ?? FALLBACK_IMAGE}
            autoPlay
            muted
            // With a single slide there is nothing to move on to, so that clip loops.
            loop={slides.length < 2}
            playsInline
            preload="auto"
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = CLIP_RATE;
            }}
            onEnded={advance}
            onError={() => setFailedSlug(active.slug)}
          />
        ) : null}
        {/* The black dip between clips */}
        <div
          ref={fadeRef}
          className="absolute inset-0 bg-black opacity-0 transition-opacity ease-in-out"
          style={{ transitionDuration: `${FADE_S}s` }}
        />
        {/* Quietly fetch the next slide's clip so it starts the moment this one ends. */}
        {nextVideo && nextVideo !== activeVideo ? (
          <video key={`preload-${nextVideo}`} className="hidden" src={nextVideo} preload="auto" muted playsInline tabIndex={-1} />
        ) : null}
        {/* No colour wash over the footage. Only the reference's faint neutral shade:
            darkest at the left edge behind the copy, gone by 72% across, plus a
            soft foot under the tiles. */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(11,11,46,0.54) 0%, rgba(11,11,46,0.16) 48%, rgba(11,11,46,0) 72%), linear-gradient(0deg, rgba(11,11,46,0.72) 0%, rgba(11,11,46,0) 54%)",
          }}
        />
      </div>

      <Container className="flex min-h-[min(49rem,calc(100svh-6rem))] flex-col justify-between gap-12 pb-10 pt-[clamp(4rem,2.5rem+8vw,11rem)]">
        <div className="hero-copy max-w-[35rem]">
          <h1 className="hero-title text-white">
            <span className="block">{hero.titleLead}</span>
            <span className="block">
              <span className="relative inline-flex overflow-hidden align-bottom">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active.slug}
                    className="tone-accent-dark inline-block whitespace-nowrap"
                    initial={reduce ? { opacity: 0 } : { y: "0.45em", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={
                      reduce
                        ? { opacity: 0, transition: { duration: 0.08 } }
                        : { y: "-0.3em", opacity: 0, transition: { duration: 0.14 } }
                    }
                    transition={{ duration: reduce ? 0.12 : 0.32, ease: EASE }}
                  >
                    {active.name}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              <span className="block sm:inline">{hero.titleTail}</span>
            </span>
          </h1>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={active.slug}
              className="mt-5 max-w-[29rem] text-lg font-medium leading-[1.35] tracking-[-0.02em] text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {active.blurb}
            </motion.p>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex h-14 items-center gap-3 rounded-xl bg-white pl-5 pr-4 text-base font-medium text-navy transition-[background-color,transform] duration-200 ease-out hover:bg-luster-50 active:scale-[0.97]"
            >
              {hero.primaryCta.label}
              <span className="arrow-badge bg-habanero text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
            <Link
              href={`/services/${active.slug}`}
              className="group inline-flex h-14 items-center gap-3 rounded-xl bg-navy-900/70 pl-5 pr-4 text-base font-medium text-white backdrop-blur-sm transition-[background-color,transform] duration-200 ease-out hover:bg-navy-900 active:scale-[0.97]"
            >
              Learn more
              <span className="arrow-badge bg-habanero text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Slide tiles */}
        <div className="flex items-end gap-3">
          <div
            role="tablist"
            aria-label="Choose a platform"
            className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:flex"
          >
            {slides.map((m, i) => {
              const selected = i === index;
              return (
                <button
                  key={m.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => select(i)}
                  className={cn(
                    "hero-tile group relative flex min-h-[5.5rem] min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-lg border p-3.5 text-left xl:basis-0",
                    selected
                      ? "border-habanero bg-habanero text-white xl:grow-[1.55]"
                      : "border-white/10 bg-navy-900/60 text-white backdrop-blur-md hover:bg-navy-900/75 xl:grow"
                  )}
                >
                  <span className="flex items-center justify-between">
                    {/* Same chip for every platform; the logo inside is sized by area, so a wide
                        wordmark and a round mark read as the same size. */}
                    <span className="grid h-7 w-[3.25rem] shrink-0 place-items-center rounded-md bg-white">
                      <EqualLogo src={m.logo} area={340} maxWidth={44} maxHeight={20} />
                    </span>
                    <ChevronRight
                      className={cn(
                        "size-4 transition-transform duration-200 group-hover:translate-x-0.5",
                        selected ? "text-white" : "text-white/50"
                      )}
                      aria-hidden
                    />
                  </span>
                  <span className="mt-2 text-base leading-tight">{m.name}</span>
                </button>
              );
            })}
          </div>

          {/* Pause / play, ringed by how much of the current clip has played */}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slides" : "Play slides"}
            className="relative hidden size-12 shrink-0 cursor-pointer place-items-center rounded-full text-white transition-colors duration-200 hover:bg-white/15 sm:grid"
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
      </Container>
    </section>
  );
}
