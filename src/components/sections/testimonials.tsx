"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { cn } from "@/lib/utils";
import { testimonials, sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";

const AUTOPLAY_MS = 4500;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  );
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  // No reviews in the CMS yet: the section stays off the page.
  if (count === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-16 bg-luster-50 py-[clamp(4rem,3rem+5vw,7rem)]">
      <Container>
        <SectionHeading
          eyebrow={sectionCopy.testimonials.eyebrow}
          title={sectionCopy.testimonials.title}
          description={sectionCopy.testimonials.description}
          className="mb-8"
        />

        {/* Google reviews badge */}
        <Reveal direction="up" className="mb-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          <Image src="/google.png" alt="Google" width={92} height={30} className="h-7 w-auto object-contain" />
          <div className="flex items-center gap-0.5" style={{ color: "#FBBC05" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          {sectionCopy.testimonials.ratingLine ? (
            <span className="text-sm font-semibold text-navy">{sectionCopy.testimonials.ratingLine}</span>
          ) : null}
        </Reveal>

        <Reveal direction="up">
        <div
          className="mx-auto max-w-3xl overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-aster focus-visible:ring-offset-2"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              prev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              next();
            }
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
            aria-live="polite"
          >
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className="w-full shrink-0 px-1"
                // A slide out of view is skipped by the keyboard too (a review can hold a link).
                inert={i !== index}
                aria-hidden={i !== index}
              >
                <div className="relative overflow-hidden card-navy rounded-3xl border border-border bg-surface p-8 shadow-soft sm:p-12">
                  <Quote
                    className="pointer-events-none absolute right-6 top-6 size-16 text-aster/10 sm:size-20"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <div className="flex items-center gap-1" aria-label={`Rated ${t.rating} out of 5`}>
                      {Array.from({ length: t.rating }).map((_, s) => (
                        <Star
                          key={s}
                          className="size-5 fill-current"
                          style={{ color: "#FBBC05" }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {/* What the review is about, when the CMS entry names a service */}
                    {t.service?.trim() ? (
                      <span className="rounded-md bg-petrol-900 px-2.5 py-1 text-xs font-semibold text-white">
                        {t.service}
                      </span>
                    ) : null}
                  </div>

                  <blockquote className="relative mt-6 text-xl font-medium text-navy sm:text-2xl">
                    &ldquo;<RichInline text={t.quote} />&rdquo;
                  </blockquote>

                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-midnight font-bold text-white">
                      {t.initials}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-bold text-navy">{t.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
        </Reveal>

        <Reveal direction="up" delay={1} className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-border bg-surface text-navy transition-colors duration-200 hover:border-aster hover:text-aster-700"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>

          <div className="flex items-center" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              // The dot stays small; the button around it is a full 44px-tall, 24px-plus-wide tap target.
              <button
                key={t.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === index}
                className="group grid h-11 min-w-6 cursor-pointer place-items-center px-[7px]"
              >
                <span
                  aria-hidden
                  className={cn(
                    "block h-2.5 rounded-full transition-all duration-300",
                    i === index
                      ? "w-7 bg-[linear-gradient(90deg,#0a5e67,#1cdee1)]"
                      : "w-2.5 bg-navy/20 group-hover:bg-navy/40"
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full border border-border bg-surface text-navy transition-colors duration-200 hover:border-aster hover:text-aster-700"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </Reveal>
      </Container>
    </section>
  );
}
