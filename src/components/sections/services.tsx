import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { buttonLabels, categories, type Category, type Marketplace, sectionCopy } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { RibbonArt } from "@/components/visuals/ribbon-art";

/**
 * Services, grouped by service area (e-commerce, digital marketing, software
 * development).
 *
 * - Home page (`compactHeading`): one card per area, each listing its services.
 * - Services page: every area as its own group of service cards. Each group
 *   and each card has an anchor, so menus and the footer can link straight to it.
 */
export function ServicesGrid({
  heading = true,
  tone = "white",
  allLink = true,
  compactHeading = false,
}: {
  /** Home page: a smaller left-aligned heading and the three area cards. */
  compactHeading?: boolean;
  heading?: boolean;
  /** Show the "All services" button beside the heading (not needed on the Services page itself). */
  allLink?: boolean;
  tone?: "white" | "luster";
}) {
  const areas = categories.filter((c) => c.services.length > 0);
  return (
    <Section id="services" tone={tone} className={compactHeading ? "scroll-mt-40 !pt-8 !pb-[clamp(3rem,2rem+3vw,5rem)]" : "deco-field scroll-mt-28"}>
      {heading ? (
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          {compactHeading ? (
            <div className="max-w-2xl">
              <h2 className="display-3 text-navy">{sectionCopy.marqueeLine}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{sectionCopy.services.description}</p>
            </div>
          ) : (
            <SectionHeading
              align="left"
              eyebrow={sectionCopy.services.eyebrow}
              title={sectionCopy.services.title}
              description={sectionCopy.services.description}
              className="max-w-3xl"
            />
          )}
          {allLink ? (
            <Button asChild variant="outline" size="lg" className="shrink-0 self-start lg:self-auto">
              <Link href="/services">
                {buttonLabels.allServices}
                <span className="arrow-badge bg-navy/10 group-hover/btn:bg-white/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
          ) : null}
        </div>
      ) : null}

      {compactHeading ? (
        <RevealGroup as="ul" className="grid gap-6 lg:grid-cols-3" stagger={0.06}>
          {areas.map((area, i) => (
            <RevealItem as="li" key={area.key}>
              <AreaCard area={area} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <div className="space-y-[clamp(3.5rem,2.5rem+3vw,5.5rem)]">
          {areas.map((area, a) => {
            // Ribbon artwork keeps cycling across the groups, so neighbouring cards differ.
            const offset = areas.slice(0, a).reduce((n, c) => n + c.services.length, 0);
            return (
              <div key={area.key} id={area.anchor} className="scroll-mt-28">
                <div className="mb-9 flex flex-col gap-2 border-b border-luster-100 pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                  <h3 className="display-3 flex items-center gap-4 text-navy">
                    <span className="h-9 w-1.5 shrink-0 rounded-full bg-accent-gradient" aria-hidden />
                    {area.name}
                  </h3>
                  <p className="max-w-xl leading-relaxed text-muted-foreground sm:text-right">{area.description}</p>
                </div>
                <RevealGroup as="ul" className="grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
                  {area.services.map((m, i) => (
                    <RevealItem as="li" key={m.slug} id={m.slug} className="scroll-mt-28">
                      <ServiceCard marketplace={m} index={offset + i} />
                    </RevealItem>
                  ))}
                </RevealGroup>
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}

/** Home page: one service area with the services inside it. */
function AreaCard({ area, index }: { area: Category; index: number }) {
  return (
    <article className="flex h-full flex-col card-navy card-lift rounded-2xl bg-surface p-2 ring-1 ring-luster-100 transition-[box-shadow] duration-200 ease-out hover:ring-navy/20">
      <Link
        href={area.href}
        aria-label={`${area.name}: view services`}
        className="frame frame-light group relative block aspect-[2/1] overflow-hidden rounded-xl bg-habanero outline-offset-4"
      >
        <RibbonArt variant={index} className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
        <span
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(60deg,rgba(6,40,54,0.92)_0%,rgba(6,40,54,0.6)_42%,rgba(28,222,225,0.12)_100%)]"
          aria-hidden
        />
        <h3 className="absolute inset-y-0 left-6 flex max-w-[62%] items-center text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-semibold leading-[1.1] tracking-tight text-white [text-shadow:0_1px_12px_rgba(11,11,46,0.45)]">
          {area.name}
        </h3>
      </Link>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{area.description}</p>

        <ul className="mt-4 border-t border-luster-100">
          {area.services.map((m) => (
            <li key={m.slug} className="border-b border-luster-100">
              <Link
                href={`/services/${m.slug}`}
                className="group/row flex items-center justify-between gap-3 py-3 text-sm font-medium text-navy transition-colors duration-150 hover:text-habanero-600"
              >
                {m.name}
                <ArrowRight
                  className="size-3.5 shrink-0 text-navy/35 transition-[transform,color] duration-200 group-hover/row:translate-x-0.5 group-hover/row:text-habanero-600"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          {/* Long area names wrap rather than widen the card on a phone. */}
          <Button asChild variant="outline" size="sm" className="h-auto min-h-9 max-w-full whitespace-normal py-2 text-left">
            <Link href={area.href}>
              {buttonLabels.exploreArea} {area.name} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

function ServiceCard({ marketplace: m, index }: { marketplace: Marketplace; index: number }) {
  const points = m.features.slice(0, 3);
  return (
    <article className="group flex h-full flex-col card-navy card-lift rounded-2xl bg-surface p-2 ring-1 ring-luster-100 transition-[box-shadow] duration-200 ease-out hover:ring-navy/20">
      <Link
        href={`/services/${m.slug}`}
        aria-label={`${m.name}: view service`}
        className="frame frame-light relative block aspect-[2/1] overflow-hidden rounded-xl bg-habanero outline-offset-4"
      >
        {m.screenshot?.trim() ? (
          // The service's real screenshot, dimmed toward the left so the name stays readable.
          <Image
            src={m.screenshot}
            alt=""
            fill
            sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <RibbonArt
            variant={index}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <span
          className={
            "pointer-events-none absolute inset-0 " +
            (m.screenshot?.trim()
              ? "bg-[linear-gradient(60deg,rgba(6,40,54,0.94)_0%,rgba(6,40,54,0.62)_45%,rgba(6,40,54,0.1)_100%)]"
              : "bg-[linear-gradient(60deg,rgba(6,40,54,0.92)_0%,rgba(6,40,54,0.6)_42%,rgba(28,222,225,0.12)_100%)]")
          }
          aria-hidden
        />
        <h3 className="absolute inset-y-0 left-6 flex max-w-[75%] items-center text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-semibold leading-[1.1] tracking-tight text-white [text-shadow:0_1px_12px_rgba(11,11,46,0.45)]">
          {m.name}
        </h3>
        {m.screenshot?.trim() && m.logo?.trim() ? (
          <span className="absolute bottom-3 right-3 inline-flex items-center rounded-lg bg-white/95 px-2.5 py-1.5 shadow-card">
            <Image src={m.logo} alt="" width={96} height={32} className="h-5 w-auto max-w-[5.5rem] object-contain" />
          </span>
        ) : null}
      </Link>

      <p className="mt-5 px-4 text-[0.95rem] leading-relaxed text-muted-foreground">{m.blurb}</p>

      {points.length ? (
        <ul className="mt-4 space-y-2.5 border-t border-luster-100 px-4 pt-4">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-navy">
              <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border border-habanero-600/60 text-habanero-600">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {point}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto px-4 pb-4 pt-6">
        <Button asChild variant="outline" size="sm">
          <Link href={`/services/${m.slug}`}>
            {buttonLabels.learnMore} <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </Button>
      </div>
    </article>
  );
}
