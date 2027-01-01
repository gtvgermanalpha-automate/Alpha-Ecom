import type { Metadata } from "next";
import Link from "next/link";

import { pageCopy, platforms, searchServices, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { keep } from "@/lib/utils";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { QueryLinks, SignRail, anchor } from "@/components/sections/service-parts";
import { serviceFilm } from "@/components/sections/service-scenes";
import { ServiceSlats } from "@/components/sections/service-stage";
import { Sized } from "@/components/shared/sized";
import "@/styles/services.css";

const { title, description } = seo.services;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  ...shareMeta("/services", title, description),
};

export default function ServicesPage() {
  return (
    <Sized page="services">
      <PageTop title={pageCopy.services.title} intro={pageCopy.services.description} crumbs={[{ label: "Services" }]} tone="ink" />
      <section className="on-dark bg-ink pb-[calc(var(--round)+3rem)] text-white" aria-label="The five services">
        <div className="px-2.5 lg:-mt-10">
          <ServiceSlats items={services.map((s) => {
            const f = serviceFilm[s.visual] ?? serviceFilm.Storefront;
            return { href: `/services/${s.slug}`, name: s.name, line: s.line, film: f.film, focus: f.focus };
          })} />
        </div>
      </section>

      <section className="sheet-top z-10 bg-paper" aria-label="Everything we do, by service">
        <div className="wrap band">
          {services.map((s) => (
            <div key={s.slug} className="reason grid gap-x-12 gap-y-4 border-t border-line py-9 first:border-0 first:pt-0 lg:grid-cols-12 lg:py-14">
              <p className="t-h4 max-w-[16ch] font-[540] text-strong lg:col-span-3 lg:pt-2"><Link href={`/services/${s.slug}`} className="wire">{keep(s.name)}</Link></p>
              <ul className="sv-run-on lg:col-span-9">
                {s.items.map((i) => <li key={i.title}><Link href={`/services/${s.slug}#${anchor(i.title)}`} prefetch={false} className="svc-link">{keep(i.title)}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="on-stone bg-stone text-ink">
        <div className="wrap band">
          <h2 className="t-d1 max-w-[12ch]">By platform</h2>
          <div className="mt-12 lg:mt-16"><SignRail signs={platforms} /></div>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="wrap band">
          <h2 className="t-d1 max-w-[12ch]">Search and AI visibility</h2>
          <div className="mt-12 lg:mt-16"><QueryLinks items={searchServices.map((s) => ({ href: `/services/${s.slug}`, label: s.name, blurb: s.blurb }))} /></div>
        </div>
      </section>
      <Questions />
      <CTA title={pageCopy.services.ctaTitle} description={pageCopy.services.ctaDescription} />
    </Sized>
  );
}
