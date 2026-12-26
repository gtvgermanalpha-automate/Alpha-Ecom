import Image from "next/image";
import Link from "next/link";

import { categories, categoryOf, marketplaces, type CategoryKey, type Marketplace } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { storeLogo } from "@/components/services/media";
import { Band, type Tone } from "@/components/services/parts";

const PARENT = "seo-services";

/** Pages for one industry or platform. They are left out of the menus, so the SEO page links them. */
export const nicheSeoPages = marketplaces.filter((m) => m.unlisted && categoryOf(m) === "marketing");

/** The SEO page above an industry or platform page, or undefined for any other service. */
export const parentOf = (m: Marketplace) =>
  nicheSeoPages.includes(m) ? marketplaces.find((p) => p.slug === PARENT && !p.unlisted) : undefined;

/** On the SEO page: every industry and platform page, as an index in the Caslon. */
export function NicheSeoPages({ tone, flush }: { tone: Tone; flush?: boolean }) {
  if (!nicheSeoPages.length) return null;
  return (
    <Band tone={tone} flush={flush} id="seo-by-industry">
      <h2 className="display-2" data-m="lines">
        <Voices text="SEO by industry and platform" />
      </h2>
      <ul className="nx-list">
        {nicheSeoPages.map((m) => (
          <li key={m.slug}>
            <Link href={`/services/${m.slug}`} className="nx-link">
              <h3 className="rp-name">{m.name}</h3>
              <p>
                <RichInline text={m.blurb} links={false} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}

/** The other services of the same area as a list of names, then a way to the other two areas. */
export function RelatedServices({ m, tone, flush }: { m: Marketplace; tone: Tone; flush?: boolean }) {
  const key: CategoryKey = categoryOf(m);
  const area = categories.find((c) => c.key === key);
  const parent = parentOf(m);
  const siblings = (area?.services ?? []).filter((s) => s.slug !== m.slug && s.slug !== parent?.slug);
  const others = categories.filter((c) => c.key !== key && c.services.length);
  if (!area || (!siblings.length && !parent && !others.length)) return null;

  return (
    <Band tone={tone} flush={flush}>
      <h2 className="display-3">{siblings.length || parent ? `More in ${area.name}` : "Our other services"}</h2>
      {parent ? (
        <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-ink-soft">
          {m.name} is part of our wider{" "}
          <Link
            href={`/services/${parent.slug}`}
            className="font-medium text-ink underline decoration-accent-ink underline-offset-4 hover:text-accent-ink"
          >
            {parent.name}
          </Link>
          .
        </p>
      ) : null}

      {siblings.length ? (
        <ul className="rel-list">
          {siblings.map((s) => {
            const logo = key === "ecommerce" ? storeLogo(s) : null;
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={cn("rel-row", logo && "has-logo")}>
                  <h3 className={key === "marketing" ? "rel-name is-serif" : "rel-name"}>{s.name}</h3>
                  <p>
                    <RichInline text={s.blurb} links={false} />
                  </p>
                  {logo ? (
                    <span className="rel-logo">
                      <Image src={logo} alt="" fill sizes="7rem" className="object-contain" />
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}

      {others.length ? (
        <p className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-2 text-lg text-ink-soft">
          We also handle
          {others.map((c) => (
            <Link key={c.key} href={c.href} className="text-link min-h-11 content-end">
              {c.name}
            </Link>
          ))}
        </p>
      ) : null}
    </Band>
  );
}
