import Image from "next/image";
import Link from "next/link";

import { categories, sectionCopy, type Category, type CategoryKey, type Marketplace } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/section";
import { RichInline } from "@/components/shared/rich-text";
import { CardArt } from "@/components/visuals/card-art";
import { serviceMedia, storeLogo } from "@/components/services/media";
import { ScreenshotFrame } from "@/components/services/parts";

/**
 * The Services page: how the three areas join, then each area in a composition of its own.
 * Every area and every service has an anchor, so menus and the footer can link straight to it.
 */
export function ServicesGrid() {
  const areas = categories.filter((c) => c.services.length > 0);
  return (
    <>
      <System areas={areas} />
      {areas.map((area) => {
        const Area = AREAS[area.key];
        return <Area key={area.key} area={area} />;
      })}
    </>
  );
}

// Anchors land under the sticky header and area bar: the page's own scroll padding (5.5rem) plus a small margin.

/** The opening statement beside the areas, whose lines run together into one. */
function System({ areas }: { areas: Category[] }) {
  const rows = areas.length;
  const joint = (rows * 100) / 2;
  return (
    <Section tone="white">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display-2">{sectionCopy.services.title}</h2>
          <p className="lead mt-5 max-w-xl text-ink-soft">
            <RichInline text={sectionCopy.services.description} />
          </p>
        </div>
        <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:col-span-6">
          <ul className="border-l-2 border-accent-ink sm:border-l-0">
            {areas.map((area) => (
              <li key={area.key} className="flex h-20 items-center pl-5 sm:h-24 sm:pl-0">
                <a
                  href={`#${area.anchor}`}
                  className="text-xl font-semibold leading-tight tracking-tight text-ink underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                >
                  {area.name}
                </a>
              </li>
            ))}
          </ul>
          {/* One line per area, starting level with its name and meeting the others at the joint. */}
          <svg
            viewBox={`0 0 300 ${rows * 100}`}
            preserveAspectRatio="none"
            fill="none"
            aria-hidden
            className="hidden size-full text-accent-ink sm:block"
          >
            {areas.map((area, i) => {
              const y = i * 100 + 50;
              return (
                <path
                  key={area.key}
                  d={`M12 ${y} C 110 ${y}, 110 ${joint}, 200 ${joint}`}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
            <path
              d={`M200 ${joint} C 260 ${joint}, 280 ${joint * 0.6}, 298 4`}
              stroke="#13c4c9"
              strokeWidth="4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </Section>
  );
}

function AreaHead({ area, className }: { area: Category; className?: string }) {
  return (
    <div className={className}>
      <h2 className="display-1">{area.name}</h2>
      <p className="lead mt-5 max-w-xl text-ink-soft">
        <RichInline text={area.description} light={area.key === "software"} />
      </p>
    </div>
  );
}

const coverLink = "outline-offset-4 after:absolute after:inset-0 after:content-['']";

/** Digital marketing: a report. Names set large in ruled rows, with a real search page beside them. */
function MarketingArea({ area }: { area: Category }) {
  const shown = area.services.find((m) => m.screenshot?.trim());
  return (
    <Section tone="white" id={area.anchor} className="scroll-mt-6 border-t border-line">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:sticky lg:top-36 lg:col-span-5 lg:self-start">
          <AreaHead area={area} />
          {shown?.screenshot ? (
            <ScreenshotFrame
              src={shown.screenshot}
              alt={shown.screenshotAlt?.trim() || `${shown.name} screenshot`}
              sizes="(min-width: 1024px) 29rem, 100vw"
              className="mt-10"
            />
          ) : null}
        </div>
        <ul className="border-t-2 border-ink lg:col-span-7">
          {area.services.map((m) => (
            <li key={m.slug} id={m.slug} className="service-row relative scroll-mt-12 border-b border-line py-7 sm:py-9">
              <h3 className="display-3 service-row-name">
                <Link href={`/services/${m.slug}`} className={cn(coverLink, "hover:text-accent-ink")}>
                  {m.name}
                </Link>
              </h3>
              <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink-soft">
                <RichInline text={m.blurb} links={false} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Website and software: a plan on the dark drawing board. Two modules with their picture, then the rest. */
function SoftwareArea({ area }: { area: Category }) {
  const lead = area.services.length > 2 ? area.services.slice(0, 2) : area.services;
  const rest = area.services.slice(lead.length);
  return (
    <Section tone="navy" id={area.anchor} className="drawing-board scroll-mt-6">
      <AreaHead area={area} className="max-w-3xl" />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-petrol-600 sm:grid-cols-2 lg:grid-cols-6">
        {lead.map((m) => (
          <li
            key={m.slug}
            id={m.slug}
            className={cn(
              "service-row relative isolate flex min-h-72 scroll-mt-12 flex-col justify-end overflow-hidden bg-petrol-800 p-6 sm:p-8 lg:min-h-96",
              lead.length === 1 ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3"
            )}
          >
            <Image
              src={m.cardImage?.trim() || serviceMedia(m).image}
              alt=""
              fill
              sizes="(min-width: 1160px) 35rem, (min-width: 640px) 50vw, 100vw"
              className="-z-20 object-cover"
            />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(4,29,39,0.96)_0%,rgba(4,29,39,0.82)_38%,rgba(4,29,39,0.2)_80%)]"
            />
            <SoftwareName m={m} />
          </li>
        ))}
        {rest.map((m, i) => (
          <li
            key={m.slug}
            id={m.slug}
            className={cn(
              "service-row relative scroll-mt-12 bg-petrol-800 p-6 transition-colors hover:bg-petrol-700 sm:p-8",
              // Pairs stand two to a row, threes three to a row; an odd one out fills its row.
              rest.length % 3 === 0 ? "lg:col-span-2" : "lg:col-span-3",
              i === rest.length - 1 && rest.length % 2 === 1 && "sm:col-span-2",
              i === rest.length - 1 && rest.length % 2 === 1 && (rest.length % 3 === 0 ? "lg:col-span-2" : "lg:col-span-6")
            )}
          >
            <SoftwareName m={m} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function SoftwareName({ m }: { m: Marketplace }) {
  return (
    <>
      <h3 className="display-3 service-row-name">
        <Link href={`/services/${m.slug}`} className={cn(coverLink, "hover:text-accent-ink")}>
          {m.name}
        </Link>
      </h3>
      <p className="mt-2.5 max-w-lg leading-relaxed text-ink-soft">
        <RichInline text={m.blurb} light links={false} />
      </p>
    </>
  );
}

/** E-commerce: a shop front. The stores stand on shelves under their own signs. */
function EcommerceArea({ area }: { area: Category }) {
  return (
    <Section tone="luster" id={area.anchor} className="scroll-mt-6">
      <AreaHead area={area} className="max-w-3xl" />
      <ul className="mt-8 grid sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
        {area.services.map((m, i) => {
          const logo = storeLogo(m);
          const picture = m.cardImage?.trim();
          return (
            <li
              key={m.slug}
              id={m.slug}
              className="service-row group relative grid scroll-mt-12 grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-5 border-b border-line-strong py-5 sm:flex sm:flex-col sm:items-stretch sm:border-b-0 sm:py-0 sm:pb-12"
            >
              <div className="sm:border-b-[6px] sm:border-luster sm:px-4">
                <div
                  className="relative isolate h-20 overflow-hidden rounded-xl bg-white transition-transform duration-300 sm:h-48 sm:rounded-b-none sm:rounded-t-2xl motion-safe:sm:group-hover:-translate-y-1.5"
                >
                  {logo ? (
                    <span className="absolute inset-3 sm:inset-x-14 sm:inset-y-12">
                      <Image src={logo} alt="" fill sizes="16rem" className="object-contain" />
                    </span>
                  ) : picture ? (
                    <Image src={picture} alt="" fill sizes="(min-width: 640px) 22rem, 7rem" className="object-cover" />
                  ) : (
                    <CardArt variant={i} />
                  )}
                </div>
              </div>
              <div className="sm:px-4 sm:pt-5">
                <h3 className="text-xl leading-snug">
                  <Link href={`/services/${m.slug}`} className={cn(coverLink, "hover:text-accent-ink")}>
                    {m.name}
                  </Link>
                </h3>
                <p className="mt-1 leading-relaxed text-ink-soft sm:mt-2">
                  <RichInline text={m.blurb} links={false} />
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

const AREAS: Record<CategoryKey, (props: { area: Category }) => React.ReactNode> = {
  marketing: MarketingArea,
  software: SoftwareArea,
  ecommerce: EcommerceArea,
};
