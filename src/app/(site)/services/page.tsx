import type { Metadata } from "next";
import Link from "next/link";

import { itemHref, pageCopy, platforms, searchServices, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { keep } from "@/lib/utils";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { QueryLinks, SignRail } from "@/components/sections/service-parts";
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
      <PageTop title={pageCopy.services.title} intro={pageCopy.services.description} crumbs={[{ label: "Services" }]} tone="sky" />
      <section className="on-stone bg-sky pb-[calc(var(--round)+3rem)] text-ink" aria-label="Our services">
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
            <div key={s.slug} className="reason grid gap-x-12 gap-y-6 border-t border-line py-10 first:border-0 first:pt-0 lg:grid-cols-12 lg:py-16">
              <div className="lg:col-span-5">
                <h2 className="t-h2"><Link href={`/services/${s.slug}`} className="svc-link">{keep(s.name)}</Link></h2>
                <p className="t-body mt-3 max-w-[38ch] text-body">{s.line}</p>
              </div>
              <ul className="grid content-start gap-x-10 sm:grid-cols-2 lg:col-span-7">
                {s.items.map((i) => <li key={i.title} className="border-b border-line"><Link href={itemHref(s, i.title)} prefetch={false} className="t-h4 block py-3.5 font-[520] transition-colors hover:text-steel">{keep(i.title)}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="on-stone bg-sage text-ink">
        <div className="wrap band">
          <h2 className="t-d1 max-w-[12ch]">By platform</h2>
          <div className="mt-12 lg:mt-16"><SignRail signs={platforms} /></div>
        </div>
      </section>

      <section className="on-stone bg-sky text-ink">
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
