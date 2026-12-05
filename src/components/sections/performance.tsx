import { sectionCopy, stats } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Container } from "@/components/shared/container";
import { Counter } from "@/components/shared/counter";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { AnalyticsVisual } from "@/components/visuals/analytics-visual";

/**
 * Performance and expertise: the company's own figures as stat tiles, beside
 * an analytics dashboard illustration (labelled as illustrative).
 */
export function Performance() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy py-[clamp(4rem,3rem+5vw,8rem)] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-40" aria-hidden />
      <div
        className="pointer-events-none absolute -right-24 bottom-[-40%] -z-10 size-[40rem] rounded-full bg-aster-700/35 blur-[120px]"
        aria-hidden
      />

      <Container className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            titleClassName="is-compact"
            inverted
            eyebrow={sectionCopy.performance.eyebrow}
            title={sectionCopy.performance.title}
            description={sectionCopy.performance.description}
          />

          <RevealGroup
            as="ul"
            className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/12"
            stagger={0.06}
          >
            {stats.map((stat) => (
              <RevealItem as="li" key={stat.label} className="bg-navy p-5 sm:p-6">
                <Icon name={stat.icon} className="size-5 text-habanero" aria-hidden />
                <p className="mt-4 font-display text-[clamp(1.75rem,1.4rem+1.5vw,2.5rem)] font-extrabold leading-none tracking-tight text-white tabular-nums">
                  <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-white/65">{stat.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal direction="left" className="lg:col-span-7">
          <figure>
            <AnalyticsVisual className="w-full" />
            <figcaption className="mt-3 text-xs text-white/50">
              Illustration of a reporting dashboard. The chart data is a visual example, not client results.
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
