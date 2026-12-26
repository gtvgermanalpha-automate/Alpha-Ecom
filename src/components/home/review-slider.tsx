"use client";

import * as React from "react";

import type { Testimonial } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/** One review at a time, set as large as a headline. The clients' names under it are the controls. */
export function ReviewSlider({ reviews }: { reviews: Testimonial[] }) {
  const [index, setIndex] = React.useState(0);
  return (
    <div role="group" aria-label="Client reviews">
      {/* Every review sits in the same grid cell, so the tallest sets the height and nothing jumps. */}
      <div className="grid pt-[clamp(2.5rem,5vw,5rem)]" aria-live="polite">
        {reviews.map((t, i) => (
          <figure key={t.slug ?? i} inert={i !== index} className={cn("quote [grid-area:1/1]", i !== index && "is-off")}>
            <blockquote className="quote-text">
              &ldquo;
              <RichInline text={t.quote} />
              &rdquo;
            </blockquote>
            <figcaption className="mt-8 text-ink-soft">
              <span className="sr-only">
                {t.name}, {t.role}, {t.company}. Rated {t.rating} out of 5.
              </span>
              {t.service?.trim() ? <span aria-hidden>{t.service}</span> : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
        {reviews.map((t, i) => (
          <li key={t.slug ?? i}>
            <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className="reviewer">
              <span className="block text-lg tracking-[-0.02em] text-ink">{t.name}</span>
              <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">
                {t.role}, {t.company}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
