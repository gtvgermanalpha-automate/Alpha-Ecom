import * as React from "react";

import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/section";
import {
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
  Website and software pages read like a plan: modules that share their walls, a specification
  sheet, and a pipeline on the dark drawing board.
*/

/** Makes the last module fill its row, so the plan never ends in an empty corner. */
function lastSpan(n: number) {
  return cn(n % 2 === 1 && "sm:col-span-2", n % 3 === 0 ? "lg:col-span-1" : n % 3 === 1 ? "lg:col-span-3" : "lg:col-span-2");
}

/** The full scope as one plan of joined modules. */
export function BlueprintScope({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} className={cn("relative bg-background p-6 sm:p-8", i === items.length - 1 && lastSpan(items.length))}>
            <ItemIcon item={item} />
            <h3 className="mt-8 text-xl leading-snug sm:mt-12">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-2.5 max-w-xl" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

/** Heading in view on the left, one specification sheet on the right. */
export function BlueprintList({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionShot section={section} sizes="(min-width: 1024px) 28rem, 100vw" className="mt-8" />
          <Outro section={section} tone={tone} slug={slug} className="mt-8" />
        </Head>
        <ul className="divide-y divide-line rounded-2xl border border-line-strong bg-surface lg:col-span-7">
          {items.map((item, i) => (
            <li key={i} className="relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 p-6 sm:gap-x-6 sm:p-8">
              <ItemIcon item={item} className="mt-0.5" />
              <div>
                <h3 className="text-xl leading-snug">
                  <ItemTitle item={item} />
                </h3>
                <ItemText item={item} tone={tone} className="mt-2" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** A few reasons in two columns, each held by a cyan line. */
export function BlueprintReasons({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {items.map((item, i) => (
          <li key={i} className="relative border-l-2 border-habanero-700 pl-6 sm:pl-8">
            <h3 className="text-xl leading-snug">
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

/** The process as a pipeline: numbered nodes on one line. */
export function BlueprintSteps({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={cn(tone === "navy" && "drawing-board", flushClass(flush))}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ol className="pipe mt-14">
        {items.map((item, i) => (
          <li key={i} className="pipe-step">
            <span className="pipe-node" aria-hidden>
              {i + 1}
            </span>
            <div>
              <h3 className="text-xl leading-snug">
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} tone={tone} className="mt-2" />
            </div>
          </li>
        ))}
      </ol>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}
