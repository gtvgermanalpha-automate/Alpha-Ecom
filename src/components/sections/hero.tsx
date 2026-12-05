"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { hero, marketplaces, platforms } from "@/lib/content";
import { Container } from "@/components/shared/container";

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
const SLIDE_MS = 6500;
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Home hero: a full-bleed photo stage. Each selling platform is one slide —
 * the headline names it, the tiles along the bottom switch between them and
 * the active tile fills with the brand colour. Slides advance on their own
 * until the visitor pauses them, picks a tile or prefers reduced motion.
 */
export function Hero() {
  const slides = (platforms.length ? platforms : marketplaces).slice(0, 6);
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const reduce = useReducedMotion();
  const active = slides[index];

  React.useEffect(() => {
    if (!playing || reduce || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [playing, reduce, slides.length]);

  const select = (i: number) => {
    setIndex(i);
    setPlaying(false);
  };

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
        {/* Darken for legible white text: heavier on the left, where the copy sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/75 to-navy-900/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-transparent to-navy-900/30" />
      </div>

      <Container className="flex min-h-[min(46rem,calc(100svh-6.5rem))] flex-col justify-between gap-12 pb-8 pt-[clamp(3.5rem,2rem+6vw,7.5rem)]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-white/70">{hero.badge}</p>

          <h1 className="hero-title mt-5 text-white">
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
              className="lead mt-6 max-w-xl text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {active.blurb}
            </motion.p>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex h-12 items-center gap-2.5 rounded-lg bg-white pl-5 pr-3 text-[0.95rem] font-semibold text-navy transition-[background-color,transform] duration-200 ease-out hover:bg-luster-50 active:scale-[0.97]"
            >
              {hero.primaryCta.label}
              <span className="arrow-badge bg-habanero text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
            <Link
              href={`/services/${active.slug}`}
              className="group inline-flex h-12 items-center gap-2.5 rounded-lg bg-white/10 pl-5 pr-3 text-[0.95rem] font-semibold text-white backdrop-blur-sm transition-[background-color,transform] duration-200 ease-out hover:bg-white/20 active:scale-[0.97]"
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
            className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6"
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
                    "group relative flex min-h-[4.75rem] cursor-pointer flex-col justify-between overflow-hidden rounded-lg border p-3 text-left transition-[background-color,border-color] duration-200",
                    selected
                      ? "border-habanero bg-habanero text-white"
                      : "border-white/15 bg-navy-900/60 text-white backdrop-blur-sm hover:border-white/40 hover:bg-navy-900/80"
                  )}
                >
                  <span className="flex items-center justify-between">
                    <span className="grid size-6 place-items-center rounded bg-white p-1">
                      <Image src={m.logo} alt="" width={24} height={24} className="size-full object-contain" />
                    </span>
                    <ChevronRight
                      className={cn(
                        "size-4 transition-transform duration-200 group-hover:translate-x-0.5",
                        selected ? "text-white" : "text-white/50"
                      )}
                      aria-hidden
                    />
                  </span>
                  <span className="mt-2 text-sm font-medium leading-tight">{m.name}</span>
                  {/* Progress line on the active tile while slides advance */}
                  {selected && playing && !reduce ? (
                    <motion.span
                      key={`${m.slug}-progress`}
                      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/80"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                      aria-hidden
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause slides" : "Play slides"}
            className="hidden size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/40 text-white transition-colors duration-200 hover:bg-white hover:text-navy sm:grid"
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
        </div>
      </Container>
    </section>
  );
}
