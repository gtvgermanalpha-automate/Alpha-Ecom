import Link from "next/link";

import { type Service, marketplaces, platforms, sectionCopy, serviceLink, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { cn, keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { AlphaMark } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Pipeline } from "@/components/sections/pipeline";
import { anchor, QueryLinks, SignRail } from "@/components/sections/service-parts";
import { serviceFilm } from "@/components/sections/service-scenes";
import { WorkVisual } from "@/components/visuals";
import "@/styles/services.css";

/** Page of one of the five services. Pages that open by day continue at night, and the other way round. */
export function ServicePage({ service: s }: { service: Service }) {
  const f = serviceFilm[s.visual] ?? serviceFilm.Storefront;
  const next = services[(services.findIndex((x) => x.slug === s.slug) + 1) % services.length];
  const nextFilm = serviceFilm[next.visual] ?? serviceFilm.Storefront;
  const signs = platforms.filter((p) => s.platforms.includes(p.slug));
  const searches = s.platforms.filter((slug) => !signs.some((p) => p.slug === slug)).map((slug) => {
    const link = serviceLink(slug);
    return link ? { ...link, blurb: marketplaces.find((m) => m.slug === slug)?.blurb } : null;
  }).filter((l) => l !== null);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.summary,
    url: `${siteConfig.url}/services/${s.slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: ["US", "GB", "AE"],
  };

  return (
    <div className="sv-opened">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageTop title={s.title} intro={s.summary} crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]} tone={f.dark ? "ink" : "stone"} film={f.film} focus={f.focus} shade={`sv-shade-${s.visual}`}>
        <ButtonLink href="/contact" look={f.dark ? "brand" : "ink"}>Discuss your project</ButtonLink>
        {s.visual === "Mapping" ? <a href="#automation" className="wire">See it work</a> : null}
      </PageTop>

      {s.visual === "Mapping" ? (
        <section id="automation" className="on-dark relative bg-ink pb-[calc(var(--round)+1rem)] text-white">
          <Pipeline film heading={sectionCopy.pipeline.title} intro={sectionCopy.pipeline.description} />
        </section>
      ) : null}

      {/* The work: its screen stays, the parts of it light up one by one. */}
      <section className={cn("sheet-top z-10", f.dark ? "on-stone bg-stone text-ink" : "on-dark bg-ink text-white")}>
        <div className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12 xl:gap-x-24">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[max(5rem,calc(50svh-21rem))]">
              <h2 className="t-d2">What we do</h2>
              <div className="mt-8 lg:mt-10"><WorkVisual name={s.visual} /></div>
              <p className={cn("t-note mt-5", f.dark ? "text-ink" : "text-body-dark")}>Example product and example data.</p>
            </div>
          </div>
          <dl className="lg:col-span-6 lg:py-[16svh]">
            {s.items.map((i) => (
              <div key={i.title} id={anchor(i.title)} className={cn("reason scroll-mt-[30svh] border-t py-7 first:border-0 lg:py-10", f.dark ? "border-ink/25" : "border-ink-line")}>
                <dt className="t-h2">{keep(i.title)}</dt>
                <dd className={cn("t-lead mt-3 max-w-[42ch]", f.dark ? "font-[450]" : "text-body-dark")}>{keep(i.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What is left behind, as the slip that comes with every parcel. */}
      <section className={cn("relative flex min-h-[min(100svh,60rem)] items-center overflow-clip", f.dark ? "on-dark bg-ink text-white" : "on-stone bg-stone text-ink")}>
        <Film name={f.dark ? "gates" : "gates-day"} fill className={f.dark ? undefined : "bg-stone"} focus="70% 60%" />
        <div className={cn("absolute inset-0", f.dark ? "bg-[linear-gradient(180deg,rgb(20_22_26/.75),rgb(20_22_26/.15)_70%)]" : "bg-[linear-gradient(180deg,rgb(226_229_232/.85),transparent_70%)]")} aria-hidden />
        <div className="wrap relative grid items-start gap-x-16 gap-y-12 py-[clamp(5rem,10vw,9rem)] lg:grid-cols-12">
          <h2 className="t-d1 lg:col-span-6">What you have at the end</h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="sv-printer">
              <div className="sv-printer-out">
                <div className="sv-slip">
                  <div className="flex items-center justify-between gap-6 border-b-2 border-ink pb-5">
                    <AlphaMark className="h-9 w-auto text-brand" />
                    <p className="t-small text-right font-[540] leading-tight">{keep(s.name)}</p>
                  </div>
                  <ul>
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-4 border-b border-dashed border-[#afb1b5] py-5">
                        <svg viewBox="0 0 32 32" className="mt-[-0.125rem] size-8 shrink-0" aria-hidden><circle cx="16" cy="16" r="16" fill="var(--stone)" /><path d="m9 16.5 5 5 9.5-11" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <span className="t-h3">{d}</span>
                      </li>
                    ))}
                  </ul>
                  <svg viewBox="0 0 300 44" className="mt-6 h-12 w-full" preserveAspectRatio="none" aria-hidden>{Array.from({ length: 66 }, (_, i) => <rect key={i} x={i * 4.56} width={[1.2, 2.8, 1.8, 3.2, 1.4][(i * 7) % 5]} height="44" fill="var(--ink)" />)}</svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {signs.length || searches.length ? (
        <nav aria-label="Related pages" className="bg-mist">
          <div className="wrap band">
            <div className={cn("grid items-start gap-x-16 gap-y-10", signs.length < 4 && signs.length && "lg:grid-cols-12")}>
              <h2 className={cn("t-d2", signs.length && signs.length < 4 && "lg:col-span-6")}>{s.visual === "Campaigns" ? "Also part of growth" : "Platform pages"}</h2>
              {signs.length ? <div className={cn(signs.length < 4 && "lg:col-span-5 lg:col-start-8")}><SignRail signs={signs} /></div> : null}
            </div>
            {searches.length ? <div className="mt-14"><QueryLinks items={searches} /></div> : null}
          </div>
        </nav>
      ) : null}

      <Questions items={s.faqs} title="Common questions" description="" structured />

      {/* The next service, already running. */}
      <section className={cn("relative flex min-h-[min(88svh,56rem)] items-end overflow-clip pb-[calc(var(--round)+3.5rem)] pt-48", nextFilm.dark ? "on-dark bg-ink text-white" : "on-stone bg-stone text-ink")}>
        <Film name={nextFilm.film} fill focus={nextFilm.focus} />
        <div className={cn("absolute inset-0", `sv-shade-${next.visual}`)} aria-hidden />
        <div className="wrap relative">
          <p className="t-lead font-[500]">Next service</p>
          <h2 className="t-d1 mt-2 max-w-[13ch]"><Link href={`/services/${next.slug}`} className="svc-link after:absolute after:-inset-[100svh]">{keep(next.name)}</Link></h2>
        </div>
      </section>
      <CTA />
    </div>
  );
}
