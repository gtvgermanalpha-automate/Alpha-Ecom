"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import type { Testimonial } from "@/lib/content";
import { RichInline } from "@/components/shared/rich-text";

/** One review at a time, changed only by the visitor. */
export function ReviewSlider({ reviews }: { reviews: Testimonial[] }) {
  const [index, setIndex] = React.useState(0);
  const count = reviews.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  return (
    <div role="group" aria-label="Client reviews">
      {/* Every review sits in the same grid cell, so the tallest sets the height and nothing jumps. */}
      <div className="grid" aria-live="polite">
        {reviews.map((t, i) => (
          <figure
            key={t.slug ?? i}
            inert={i !== index}
            className={i === index ? "quote-in [grid-area:1/1]" : "invisible [grid-area:1/1]"}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span role="img" aria-label={`Rated ${t.rating} out of 5`} className="flex gap-0.5 text-[#c98a00]">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} className="size-4.5 fill-current" aria-hidden />
                ))}
              </span>
              {/* What the review is about, when the CMS entry names a service */}
              {t.service?.trim() ? <span className="text-sm font-medium text-accent-ink">{t.service}</span> : null}
            </div>
            <blockquote className="mt-6 text-pretty text-[clamp(1.5rem,1.15rem+1.5vw,2.375rem)] font-medium leading-[1.24] tracking-[-0.028em] text-ink">
              &ldquo;<RichInline text={t.quote} />&rdquo;
            </blockquote>
            <figcaption className="mt-8">
              <span className="block text-lg font-semibold tracking-tight text-ink">{t.name}</span>
              <span className="mt-0.5 block text-ink-soft">
                {t.role}, {t.company}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {count > 1 ? (
        <div className="mt-10 flex items-center gap-2.5">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="carousel-btn">
            <ArrowLeft className="size-4.5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next review" className="carousel-btn">
            <ArrowRight className="size-4.5" aria-hidden />
          </button>
          <span className="ml-3 text-sm tabular-nums text-ink-soft">
            {index + 1} of {count}
          </span>
        </div>
      ) : null}
    </div>
  );
}
