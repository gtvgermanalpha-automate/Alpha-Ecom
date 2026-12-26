import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeContent, sectionCopy, stats } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Counter } from "@/components/shared/counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { TwoTone } from "@/components/shared/section-heading";
import { AnalyticsVisual } from "@/components/visuals/analytics-visual";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Performance and expertise: the analytics dashboard illustration, on a light
 * cream sheet of its own, stands on the white page; then a gradient brand panel carries the headline, two buttons
 * and the company's own figures as a row of tiles.
 */
export function Performance() {
  const { primary, secondary } = homeContent.performanceCtas;
  return (
    <section className="bg-background pb-[clamp(3rem,2rem+4vw,6rem)] pt-[clamp(2rem,1.5rem+2vw,3.5rem)]">
      <Container>
        {/* Dashboard, straight on the page */}
        <Reveal>
          <figure className="px-0 pt-2 sm:px-10 sm:pt-4">
            <AnalyticsVisual className="mx-auto block w-full max-w-4xl" />
            <figcaption className="sr-only">
              Illustration of a reporting dashboard. The chart data is a visual example, not client results.
            </figcaption>
          </figure>
        </Reveal>

        {/* Gradient brand panel */}
        <div className="edge-dark on-dark relative isolate overflow-hidden rounded-[2rem] bg-petrol-800 bg-[linear-gradient(60deg,#062836_0%,#0a4f5a_60%,#0f7f88_100%)] px-5 pb-6 pt-14 text-center text-white sm:px-8 sm:pt-16">
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(28,222,225,0.35)_0%,transparent_55%),radial-gradient(90%_70%_at_50%_115%,rgba(28,222,225,0.45)_0%,transparent_60%)] opacity-70"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-petrol-800/30 to-petrol-900/80" aria-hidden />

          <Reveal>
            <p className="text-sm font-medium text-white/75">{sectionCopy.performance.eyebrow}</p>
            <h2 className="display-2 mx-auto mt-4 max-w-3xl text-white">
              <TwoTone text={sectionCopy.performance.title} />
            </h2>
            <p className="lead mx-auto mt-4 max-w-2xl text-white/80">
              <RichInline text={sectionCopy.performance.description} light />
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={primary.href}
                className="group inline-flex h-12 items-center gap-2.5 key-light rounded-lg bg-white pl-5 pr-3 text-[0.95rem] font-semibold text-midnight transition-[background-color,transform] duration-200 ease-out hover:bg-white/90 active:scale-[0.97]"
              >
                {primary.label}
                <span className="arrow-badge bg-accent-fill text-white">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
              <Link
                href={secondary.href}
                className="group inline-flex h-12 items-center gap-2.5 glass-edge rounded-lg bg-petrol-900 pl-5 pr-3 text-[0.95rem] font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-petrol-700 active:scale-[0.97]"
              >
                {secondary.label}
                <span className="arrow-badge bg-white text-midnight">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </Reveal>

          <RevealGroup as="ul" className="mt-12 grid grid-cols-2 gap-2 text-left lg:grid-cols-4" stagger={0.06}>
            {stats.map((stat) => (
              <RevealItem as="li" key={stat.label}>
                <div className="flex h-full min-h-[9.5rem] flex-col justify-between rounded-2xl border border-white/15 bg-petrol-900/45 p-5 backdrop-blur-sm">
                  <p className="text-right text-[clamp(1.9rem,1.4rem+1.8vw,3rem)] font-semibold leading-none tracking-tight text-white tabular-nums">
                    <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="max-w-[10rem] text-sm leading-snug text-white/85">{stat.label}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
