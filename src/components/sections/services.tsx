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
}: {
  heading?: boolean;
  /** Show the "All services" button beside the heading (not needed on the Services page itself). */
  allLink?: boolean;
  tone?: "white" | "luster";
}) {
  return (
    <Section id="services" tone={tone}>
      {heading ? (
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow={sectionCopy.services.eyebrow}
            title={sectionCopy.services.title}
            description={sectionCopy.services.description}
            className="max-w-3xl"
          />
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
            <ServiceCard marketplace={m} index={i} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

function ServiceCard({ marketplace: m, index }: { marketplace: Marketplace; index: number }) {
  const points = m.features.slice(0, 3);
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/services/${m.slug}`}
        aria-label={`${m.name}: view service`}
        className="relative block aspect-[16/9] overflow-hidden rounded-xl bg-navy outline-offset-4"
      >
        <RibbonArt
          variant={index}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy-900/90 via-navy-900/45 to-transparent"
          aria-hidden
        />
        <span className="absolute left-4 top-4 grid h-11 min-w-11 place-items-center rounded-lg bg-white px-2 shadow-soft">
          <Image
            src={m.logo}
            alt=""
            width={96}
            height={40}
            className="h-6 w-auto max-w-[5.5rem] object-contain"
          />
        </span>
        <h3 className="display-3 absolute inset-x-4 bottom-4 text-white [text-shadow:0_1px_14px_rgba(11,11,46,0.55)]">
          {m.name}
        </h3>
      </Link>

      <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground">{m.blurb}</p>

      {points.length ? (
        <ul className="mt-4 space-y-2.5">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-navy">
              <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-aster-100 text-aster-700">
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
