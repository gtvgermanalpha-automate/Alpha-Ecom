import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { marketplaces, type Marketplace, sectionCopy } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { RibbonArt } from "@/components/visuals/ribbon-art";

/**
 * Core services: one capability card per service. Each card has its own ribbon
 * banner (so no two look the same), the service logo, its key points and a
 * link to the full service page.
 */
export function ServicesGrid({
  heading = true,
  tone = "white",
  allLink = true,
  compactHeading = false,
}: {
  /** Home page: a smaller left-aligned heading, because the big statement sits above the section. */
  compactHeading?: boolean;
  heading?: boolean;
  /** Show the "All services" button beside the heading (not needed on the Services page itself). */
  allLink?: boolean;
  tone?: "white" | "luster";
}) {
  return (
    <Section id="services" tone={tone} className={compactHeading ? "scroll-mt-40 !pt-8 !pb-[clamp(3rem,2rem+3vw,5rem)]" : "scroll-mt-28"}>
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
                All services
                <span className="arrow-badge bg-navy/10 group-hover/btn:bg-white/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
          ) : null}
        </div>
      ) : null}

      <RevealGroup as="ul" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
        {marketplaces.map((m, i) => (
          <RevealItem as="li" key={m.slug}>
            <ServiceCard marketplace={m} index={i} showLogo={!compactHeading} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

function ServiceCard({
  marketplace: m,
  index,
  showLogo,
}: {
  marketplace: Marketplace;
  index: number;
  /** The home page leaves the logo off: the tile already carries the name. */
  showLogo: boolean;
}) {
  const points = m.features.slice(0, 3);
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/services/${m.slug}`}
        aria-label={`${m.name}: view service`}
        className="relative block aspect-[2/1] overflow-hidden rounded-xl bg-habanero outline-offset-4"
      >
        <RibbonArt
          variant={index}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-habanero-700/85 via-habanero-600/40 to-transparent"
          aria-hidden
        />
        {showLogo ? (
          <span className="absolute right-4 top-4 grid h-9 min-w-9 place-items-center rounded-md bg-white px-1.5 shadow-soft">
            <Image
              src={m.logo}
              alt=""
              width={96}
              height={40}
              className="h-5 w-auto max-w-[4.5rem] object-contain"
            />
          </span>
        ) : null}
        <h3 className="absolute inset-y-0 left-6 flex max-w-[60%] items-center text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] font-semibold leading-[1.1] tracking-tight text-white [text-shadow:0_1px_12px_rgba(11,11,46,0.45)]">
          {m.name}
        </h3>
      </Link>

      <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">{m.blurb}</p>

      {points.length ? (
        <ul className="mt-4 space-y-2.5">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-navy">
              <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border border-habanero text-habanero-600">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {point}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-6">
        <Button asChild variant="outline" size="sm">
          <Link href={`/services/${m.slug}`}>
            Learn more <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </Button>
      </div>
    </article>
  );
}
