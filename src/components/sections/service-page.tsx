import Link from "next/link";

import { type Service, serviceLink, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Pipeline } from "@/components/sections/pipeline";
import { WorkVisual } from "@/components/visuals";

const ground = { Storefront: "mist", Listings: "mist", Mapping: "ink", Campaigns: "volt", Dispatch: "paper" } as const;

/** Page of one of the five services. */
export function ServicePage({ service: s }: { service: Service }) {
  const links = s.platforms.map(serviceLink).filter((l) => l !== null);
  const next = services[(services.findIndex((x) => x.slug === s.slug) + 1) % services.length];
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageTop title={s.title} intro={s.summary} crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]} tone={ground[s.visual]} aside={<WorkVisual name={s.visual} />}>
        <ButtonLink href="/contact" look={s.visual === "Campaigns" ? "white" : "volt"}>Discuss your project</ButtonLink>
      </PageTop>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-h2">What we do</h2>
          <dl className="mt-10 lg:mt-14">
            {s.items.map((i) => (
              <div key={i.title} className="grid gap-x-16 gap-y-1.5 border-t border-line py-6 last:border-b lg:grid-cols-12 lg:items-baseline">
                <dt className="t-h3 lg:col-span-6">{i.title}</dt>
                <dd className="t-body text-body lg:col-span-6">{i.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {s.visual === "Mapping" ? (
        <section id="automation" className="on-dark bg-ink text-white">
          <div className="wrap band"><h2 className="t-h2 mb-14 max-w-[20ch]">Try it on an example product</h2><Pipeline /></div>
        </section>
      ) : null}

      <section className="bg-paper">
        <div className="wrap band-tight grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2">What you have at the end</h2>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {s.deliverables.map((d) => <li key={d} className="t-h4 border-l-[3px] border-volt pl-4">{d}</li>)}
            </ul>
          </div>
          {links.length ? (
            <nav aria-label="Related pages" className="lg:col-span-5">
              <h2 className="t-h4 text-body">{s.visual === "Campaigns" ? "Also part of growth" : "Platform pages"}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {links.map((l) => <li key={l.href}><Link href={l.href} className="flex min-h-11 items-center rounded-md bg-white px-4 font-[540] transition-colors hover:bg-volt hover:text-white">{l.label}</Link></li>)}
              </ul>
            </nav>
          ) : null}
        </div>
      </section>

      <Questions items={s.faqs} title="Common questions" description="" structured tone="white" />

      <section className="bg-mist">
        <Link href={`/services/${next.slug}`} className="group wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-12 lg:py-16">
          <span className="t-small text-body">Next service</span>
          <span className="t-d2 font-[560] group-hover:text-volt">{next.name}</span>
        </Link>
      </section>
      <CTA />
    </>
  );
}
