import * as React from "react";

import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/section";
import {
  columnsFor,
  flushClass,
  Head,
  HeadWithShot,
  ItemIcon,
  ItemText,
  ItemTitle,
  Outro,
  SectionShot,
  type LayoutProps,
} from "@/components/services/parts";

/*
  Digital Marketing pages read like a report: full-width ruled rows, no boxes, and a process
  that climbs from left to right.
*/

/** The full scope: one ruled row per point, its name on the left and what it means on the right. */
export function ReportScope({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className="mt-12 border-t-2 border-ink">
        {items.map((item, i) => (
          <li key={i} className="relative grid gap-x-14 gap-y-2.5 border-b border-line py-6 md:grid-cols-12 md:py-7">
            <h3 className="flex items-start gap-4 text-xl leading-snug md:col-span-5">
              <ItemIcon item={item} className="mt-0.5" />
              <span>
                <ItemTitle item={item} />
              </span>
            </h3>
            <ItemText item={item} tone={tone} className="pl-10 md:col-span-7 md:pl-0" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

/** Heading in view on the left, the points in two ruled columns on the right. */
export function ReportList({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionShot section={section} sizes="(min-width: 1024px) 28rem, 100vw" className="mt-8" />
          <Outro section={section} tone={tone} slug={slug} className="mt-8" />
        </Head>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
          {items.map((item, i) => (
            <li key={i} className="relative border-t border-line-strong pt-5">
              <ItemIcon item={item} />
              <h3 className="mt-4 text-xl leading-snug">
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} tone={tone} className="mt-2" />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** A few reasons side by side, each under a strong rule. */
export function ReportReasons({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className={cn("mt-12 grid gap-x-8 gap-y-9", columnsFor(items.length))}>
        {items.map((item, i) => (
          <li key={i} className="relative border-t-2 border-accent-ink pt-5">
            <h3 className="text-lg leading-snug">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-2" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

/** The process as a staircase: each step stands higher than the one before it. */
export function ReportSteps({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ol className="rise mt-12">
        {items.map((item, i) => (
          <li key={i} className="rise-step" style={{ "--below": items.length - 1 - i } as React.CSSProperties}>
            <span className="display-3 text-accent-ink" aria-hidden>
              {i + 1}
            </span>
            <h3 className="mt-2 text-xl leading-snug">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-2" />
          </li>
        ))}
      </ol>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}
