import Image from "next/image";
import Link from "next/link";

import { categories, categoryOf, marketplaces, type Marketplace } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { RichInline } from "@/components/shared/rich-text";
import { storeLogo } from "@/components/services/media";
import { flushClass, type Tone } from "@/components/services/parts";

const PARENT = "seo-services";

/** Pages for one industry or platform. They are left out of the menus, so the SEO page links them. */
export const nicheSeoPages = marketplaces.filter((m) => m.unlisted && categoryOf(m) === "marketing");

/** The SEO page above an industry or platform page, or undefined for any other service. */
export const parentOf = (m: Marketplace) =>
  nicheSeoPages.includes(m) ? marketplaces.find((p) => p.slug === PARENT && !p.unlisted) : undefined;

const rowLink =
  "underline decoration-transparent decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent-ink hover:decoration-accent-ink";

function Rows({ services }: { services: Marketplace[] }) {
  return (
    <ul className="mt-10 grid border-t border-line-strong md:grid-cols-2 md:gap-x-14">
      {services.map((m) => (
        <li key={m.slug} className="relative border-b border-line py-6">
          <h3 className="text-xl leading-snug">
            <Link href={`/services/${m.slug}`} className={rowLink}>
              {m.name}
            </Link>
          </h3>
          <p className="mt-1.5 leading-relaxed text-ink-soft">
            <RichInline text={m.blurb} links={false} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/** On the SEO page: every industry and platform page. */
export function NicheSeoPages({ tone, flush }: { tone: Tone; flush?: boolean }) {
  if (!nicheSeoPages.length) return null;
  return (
    <Section tone={tone} className={flushClass(flush)} id="seo-by-industry">
      <h2 className="display-2">SEO by industry and platform</h2>
      <Rows services={nicheSeoPages} />
    </Section>
  );
}

/** The other services of the same area, then a way to the other two areas. */
export function RelatedServices({ m, tone, flush }: { m: Marketplace; tone: Tone; flush?: boolean }) {
  const key = categoryOf(m);
  const area = categories.find((c) => c.key === key);
  const parent = parentOf(m);
  const siblings = (area?.services ?? []).filter((s) => s.slug !== m.slug && s.slug !== parent?.slug);
  const others = categories.filter((c) => c.key !== key && c.services.length);
  if (!area || (!siblings.length && !parent && !others.length)) return null;

  return (
    <Section tone={tone} className={flushClass(flush)}>
      <h2 className="display-2">{siblings.length || parent ? `More in ${area.name}` : "Our other services"}</h2>
      {parent ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
          {m.name} is part of our wider{" "}
          <Link
            href={`/services/${parent.slug}`}
            className="font-semibold text-accent-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink"
          >
            {parent.name}
          </Link>
          .
        </p>
      ) : null}

      {siblings.length ? (
        key === "ecommerce" ? (
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
            {siblings.map((s) => {
              const logo = storeLogo(s);
              return (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group block rounded-2xl text-center">
                    <span className="grid h-28 place-items-center rounded-2xl border border-line bg-white px-6 py-7 transition-colors group-hover:border-accent-ink">
                      {logo ? (
                        <span className="relative block size-full">
                          <Image src={logo} alt="" fill sizes="12rem" className="object-contain" />
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-3 block font-semibold text-ink group-hover:text-accent-ink">{s.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <Rows services={siblings} />
        )
      ) : null}

      {others.length ? (
        <p className="mt-10 flex flex-wrap items-center gap-x-6 text-ink-soft">
          We also handle
          {others.map((c) => (
            <Link
              key={c.key}
              href={c.href}
              className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
            >
              {c.name}
            </Link>
          ))}
        </p>
      ) : null}
    </Section>
  );
}
