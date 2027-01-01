import * as React from "react";

import { type Marketplace, type ServiceSection, platforms, searchServices } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { cn, keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";
import { ButtonLink } from "@/components/ui/button";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { RichInline } from "@/components/shared/rich-text";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { QueryLinks, SearchDemo, Sign, SignRail } from "@/components/sections/service-parts";
import { Belt } from "@/components/sections/service-stage";
import "@/styles/services.css";
import { ArticleBody } from "@/components/shared/article-body";
import { plainInline } from "@/lib/inline-text";

const lines = (text?: string) => (text ?? "").split(/\r?\n/).map((p) => p.trim()).filter(Boolean);

/* ─── Grounds: every section names the ones it can stand on, and never repeats the one before ─── */

type Ground = "paper" | "mist" | "stone" | "sage" | "sky";
const looks: Record<Ground, { box: string; quiet: string; rule: string; button: "ink" | "brand" }> = {
  paper: { box: "bg-paper", quiet: "text-body", rule: "border-line", button: "ink" },
  mist: { box: "bg-mist", quiet: "text-body", rule: "border-[#c6c8cc]", button: "ink" },
  stone: { box: "on-stone bg-stone text-ink", quiet: "font-[450]", rule: "border-ink/25", button: "ink" },
  sage: { box: "on-stone bg-sage text-ink", quiet: "font-[450]", rule: "border-ink/25", button: "ink" },
  sky: { box: "on-stone bg-sky text-ink", quiet: "font-[450]", rule: "border-ink/25", button: "brand" },
};
type Kind = "belt" | "ladder" | "beside" | "route" | "table" | "text";
const grounds: Record<Kind, Ground[]> = {
  belt: ["sky", "sage"],
  ladder: ["sage", "sky"],
  beside: ["paper", "mist"],
  route: ["sky", "sage"],
  table: ["mist", "paper"],
  text: ["stone", "mist"],
};
const beside: FilmName[] = ["racks", "gates", "market", "over"];

type Placed = { section: ServiceSection; kind: Kind; ground: Ground; film: FilmName; flip: boolean };

/** Turns the dashboard's section styles into layouts. Empty style means "Cards", as in the dashboard. */
function place(sections: ServiceSection[]): Placed[] {
  let last: Ground = "paper";
  let belts = 0;
  let films = 0;
  return sections.map((section) => {
    const style = (section.style || "Cards").toLowerCase();
    const n = section.items?.length ?? 0;
    let kind: Kind = style === "steps" ? "route" : style === "table" ? "table" : style === "text" ? "text" : style === "list" ? "beside" : n > 4 && belts === 0 ? "belt" : "ladder";
    if (!n && kind !== "table") kind = "text";
    if (kind === "belt") belts++;
    const ground: Ground = grounds[kind].find((g) => g !== last) ?? grounds[kind][0];
    last = ground;
    const at = kind === "beside" ? films++ : 0;
    return { section, kind, ground, film: beside[at % beside.length], flip: at % 2 === 1 };
  });
}

/* ─── Pieces ─── */

function Paragraphs({ text, className }: { text?: string; className?: string }) {
  return lines(text).map((p) => <p key={p} className={className}><RichInline text={p} /></p>);
}

function Close({ section: s, ground, className }: { section: ServiceSection; ground: Ground; className?: string }) {
  if (!s.outro?.trim() && !s.ctaLabel?.trim()) return null;
  const look = looks[ground];
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-x-14 gap-y-7", className)}>
      {s.outro?.trim() ? <div className="max-w-[56ch] space-y-3"><Paragraphs text={s.outro} className={cn("t-lead", look.quiet)} /></div> : null}
      {s.ctaLabel?.trim() ? <ButtonLink href={s.ctaHref?.trim() || "/contact"} look={look.button}>{s.ctaLabel}</ButtonLink> : null}
    </div>
  );
}

const Head = ({ s, ground }: { s: ServiceSection; ground: Ground }) => (
  <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-12">
    <h2 className="t-h2 lg:col-span-7">{keep(s.title.trim())}</h2>
    {s.intro?.trim() ? <div className="max-w-[56ch] space-y-3 lg:col-span-5"><Paragraphs text={s.intro} className={cn("t-body", looks[ground].quiet)} /></div> : null}
  </div>
);

/** One dashboard section, in the layout the editor picked. */
function Block({ section: s, kind, ground, film, flip }: Placed) {
  const look = looks[ground];
  const items = s.items ?? [];

  if (kind === "belt") {
    // Parcels differ in color and height, like a real line.
    const tall = ["21rem", "24rem", "20rem", "22.5rem", "25rem"];
    return (
      <section className={look.box}>
        <Belt
          count={items.length}
          label={`${s.title.trim()}, scrollable`}
          head={<Head s={s} ground={ground} />}
          foot={s.outro?.trim() || s.ctaLabel?.trim() ? <div className="wrap pb-[var(--band)]"><Close section={s} ground={ground} /></div> : null}
        >
          <ul className="sv-belt-row">
            {items.map((item, i) => (
              <li key={`${i}-${item.title}`} className="sv-parcel" data-box={i % 3} style={{ "--tall": tall[i % tall.length] } as React.CSSProperties}>
                <h3 className="t-h3">{keep(item.title)}</h3>
                {item.text?.trim() ? <p className="t-body !leading-[1.5]"><RichInline text={item.text} /></p> : null}
              </li>
            ))}
          </ul>
        </Belt>
      </section>
    );
  }

  if (kind === "ladder") {
    const steps = ["lg:col-start-1", "lg:col-start-3", "lg:col-start-5", "lg:col-start-7"];
    return (
      <section className={look.box}>
        <div className="wrap band">
          <Head s={s} ground={ground} />
          <ul className="mt-14 lg:mt-20">
            {items.map((item, i) => (
              <li key={`${i}-${item.title}`} className={cn("reason border-t py-7 lg:grid lg:grid-cols-12 lg:py-9", look.rule)}>
                <div className={cn("lg:col-span-6", steps[i % steps.length])}>
                  <h3 className="t-h2">{keep(item.title)}</h3>
                  {item.text?.trim() ? <p className={cn("t-lead mt-3 max-w-[50ch]", look.quiet)}><RichInline text={item.text} /></p> : null}
                </div>
              </li>
            ))}
          </ul>
          <Close section={s} ground={ground} className="mt-12" />
        </div>
      </section>
    );
  }

  if (kind === "beside") {
    return (
      <section className={look.box}>
        <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12 xl:gap-x-24">
          <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
            <div className="frame parallax relative aspect-[4/3] lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(calc(100svh-8rem),46rem)]"><Film name={film} fill focus={film === "over" ? "60% 50%" : "58% 50%"} sizes="(max-width: 1024px) 100vw, 45vw" /></div>
          </div>
          <div className="lg:col-span-7 lg:py-6">
            <h2 className="t-h2">{keep(s.title.trim())}</h2>
            <div className="mt-6 max-w-[60ch] space-y-4"><Paragraphs text={s.intro} className={cn("t-lead", look.quiet)} /></div>
            <ul className="mt-10 lg:mt-14">
              {items.map((item, i) => (
                <li key={`${i}-${item.title}`} className={cn("border-t py-6 lg:py-7", look.rule)}>
                  <h3 className="t-h3">{keep(item.title)}</h3>
                  {item.text?.trim() ? <p className={cn("t-body mt-2 max-w-[60ch]", look.quiet)}><RichInline text={item.text} /></p> : null}
                </li>
              ))}
            </ul>
            <Close section={s} ground={ground} className="mt-6" />
          </div>
        </div>
      </section>
    );
  }

  if (kind === "route") {
    return (
      <section className={cn("overflow-clip", look.box)}>
        <div className="wrap band">
          <Head s={s} ground={ground} />
          <ol className="sv-route sv-route-lane mt-16 lg:mt-20">
            <li className="contents" aria-hidden><span className="sv-route-line"><span className="sv-route-run"><span className="sv-route-car" /></span></span></li>
            {items.map((item, n) => (
              <li key={`${n}-${item.title}`} className="sv-route-step">
                <span className="sv-route-no num" aria-hidden>{n + 1}</span>
                <div className="max-lg:mt-2">
                  <h3 className="t-h2">{keep(item.title)}</h3>
                  {item.text?.trim() ? <p className={cn("t-lead mt-3 max-w-[42ch]", look.quiet)}><RichInline text={item.text} /></p> : null}
                </div>
              </li>
            ))}
          </ol>
          <Close section={s} ground={ground} className="mt-14" />
        </div>
      </section>
    );
  }

  if (kind === "table") {
    const columns = (s.tableColumns ?? []).filter((c) => c.trim());
    const rows = (s.tableRows ?? []).filter((r) => r.label?.trim());
    return (
      <section className={look.box}>
        <div className="wrap band">
          <Head s={s} ground={ground} />
          {columns.length > 1 && rows.length ? <ComparisonTable caption={s.title} columns={columns} rows={rows} className="mt-12 lg:mt-16" /> : null}
          <Close section={s} ground={ground} className="mt-12" />
        </div>
      </section>
    );
  }

  const [first, ...rest] = lines(s.intro);
  return (
    <section className={look.box}>
      <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 className="t-d2 lg:col-span-6">{keep(s.title.trim())}</h2>
        <div className="lg:col-span-6 lg:pt-1">
          {first ? <p className="t-h3 !font-[480]"><RichInline text={first} /></p> : null}
          <div className="mt-6 max-w-[58ch] space-y-4">{rest.map((p) => <p key={p} className={cn("t-lead", look.quiet)}><RichInline text={p} /></p>)}</div>
          <Close section={s} ground={ground} className="mt-9" />
        </div>
      </div>
    </section>
  );
}

/** The storefront for Shopify, whose work is the storefront itself; the market for the rest. */
const openings: Record<string, { film: FilmName; shade: string; focus?: string }> = {
  shopify: { film: "shopfront", shade: "sv-shade-Storefront", focus: "62% 50%" },
  onbuy: { film: "ride", shade: "sv-shade-Mapping" },
  amazon: { film: "racks", shade: "sv-shade-Dispatch" },
};
const market = { film: "market", shade: "sv-shade-Listings", focus: "55% 50%" } as const;
const searchOpening = { film: "gates", shade: "sv-shade-Listings", focus: "70% 60%" } as const;

/** Page of a platform (Shopify, eBay, OnBuy...) or an SEO service. All text comes from the dashboard. */
export function PlatformPage({ page: m }: { page: Marketplace }) {
  const intro = (m.intro ?? []).filter((p) => p.trim());
  const sections = (m.sections ?? []).filter((s) => s.title?.trim());
  const faqs = (m.faqs ?? []).filter((f) => f.question?.trim() && f.answer?.trim());
  const heading = m.heroTitle?.trim() || `${m.name} Store Creation & Management`;
  const isPlatform = m.menuColumn === "Left";
  const others = platforms.filter((p) => p.slug !== m.slug);
  const searches = searchServices.filter((p) => p.slug !== m.slug);
  const open = isPlatform ? (openings[m.slug] ?? market) : searchOpening;
  const placed = place(sections.length ? sections : m.features.length ? [{ title: `What we handle on ${m.name}`, intro: m.description, items: m.features.map((f) => ({ title: f })) }] : []);
  const [lead, ...more] = intro.length ? intro : [m.description];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: heading,
    description: m.seoDescription?.trim() || plainInline(m.description),
    url: `${siteConfig.url}/services/${m.slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: ["US", "GB", "AE"],
  };

  return (
    <div className="sv-plat">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageTop
        title={heading}
        intro={m.blurb}
        crumbs={[isPlatform ? { label: "Platforms", href: "/platforms" } : { label: "Services", href: "/services" }, { label: m.name }]}
        tone="stone"
        film={open.film}
        focus={open.focus}
        shade={open.shade}
        aside={isPlatform ? <Sign solo sign={m} /> : <SearchDemo answers={/\b(aeo|geo|ai)\b/.test(m.slug)} />}
      >
        <ButtonLink href="/contact" look="brand">{m.ctaLabel?.trim() || "Book a free consultation"}</ButtonLink>
      </PageTop>

      <section className="sheet-top z-10 bg-paper">
        <div className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-12 xl:gap-x-24">
          <h2 className="t-h2 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">{keep(m.overviewTitle?.trim() || `Your ${m.name} channel, run end to end`)}</h2>
          <div className="lg:col-span-6">
            {lead ? <p className="t-h3 !font-[480] !leading-[1.32]"><RichInline text={lead} /></p> : null}
            <div className="mt-7 max-w-[62ch] space-y-5">{more.map((p) => <p key={p} className="t-lead text-body"><RichInline text={p} /></p>)}</div>
          </div>
        </div>
      </section>

      {placed.map((p, i) => <Block key={i} {...p} />)}

      {m.body?.length ? (
        <section className="bg-paper"><div className="wrap band"><div className="prose-body max-w-[46rem]"><ArticleBody blocks={m.body} /></div></div></section>
      ) : null}

      <Questions items={faqs} title={m.faqTitle?.trim() || "Common questions"} description="" structured />

      {(isPlatform ? others : searches).length ? (
        <nav aria-label={isPlatform ? "Other platforms" : "Related services"} className="bg-mist">
          <div className="wrap band">
            <h2 className="t-d2">{isPlatform ? "Other platforms we run" : "More on search"}</h2>
            <div className="mt-10 lg:mt-14">{isPlatform ? <SignRail signs={others} /> : <QueryLinks items={searches.map((x) => ({ href: `/services/${x.slug}`, label: x.name, blurb: x.blurb }))} />}</div>
          </div>
        </nav>
      ) : null}
      <CTA title={m.ctaTitle?.trim()} description={m.ctaDescription?.trim()} />
    </div>
  );
}
