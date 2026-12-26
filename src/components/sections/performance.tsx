import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeContent, sectionCopy, stats } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/shared/counter";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";

/** The company's own figures, set large on the home page's one dark section. */
export function Performance() {
  const { primary, secondary } = homeContent.performanceCtas;
  return (
    <Section tone="navy" className="isolate overflow-clip">
      {/* Decorative: a rising line, not a chart. It carries no scale and no values. */}
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 size-full max-sm:hidden"
      >
        <defs>
          <linearGradient id="growth-fill" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#1cdee1" stopOpacity="0.16" />
            <stop offset="1" stopColor="#1cdee1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 684 C 420 680 860 676 1080 640 S 1330 430 1440 40 V700 H0 Z" fill="url(#growth-fill)" />
        <path
          d="M0 684 C 420 680 860 676 1080 640 S 1330 430 1440 40"
          pathLength={100}
          className="growth-line"
          stroke="#1cdee1"
          strokeOpacity="0.55"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[40rem]">
          <h2 className="display-2 text-white">{sectionCopy.performance.title}</h2>
          {sectionCopy.performance.description ? (
            <p className="lead mt-4 text-ink-soft">
              <RichInline text={sectionCopy.performance.description} light />
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="cyan" size="lg">
            <Link href={primary.href}>
              {primary.label} <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild variant="outline-white" size="lg">
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
        </div>
      </div>

      {stats.length ? (
        <dl className="mt-[clamp(3rem,2rem+4vw,6rem)] grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end border-t border-line-strong pt-5">
              <dt className="mt-3 text-base leading-snug text-ink-soft sm:text-lg">{s.label}</dt>
              <dd className="figure text-white">
                <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
    </Section>
  );
}
