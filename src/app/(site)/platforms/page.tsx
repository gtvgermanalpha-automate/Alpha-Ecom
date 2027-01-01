import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { pageCopy, platforms, sectionCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { Film } from "@/components/film/film";
import { Connector } from "@/components/sections/connector";
import { CTA } from "@/components/sections/cta";
import { PageTop } from "@/components/sections/page-top";
import { Sign } from "@/components/sections/service-parts";
import { Sized } from "@/components/shared/sized";
import "@/styles/services.css";
import { RichInline } from "@/components/shared/rich-text";

const { title, description } = seo.platforms;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/platforms" },
  ...shareMeta("/platforms", title, description),
};

const around = [
  { name: "Google", text: "Merchant Center feeds, Shopping and Search campaigns, analytics and Search Console." },
  { name: "Meta", text: "Product catalogs and campaigns on Facebook and Instagram, with matching conversion events." },
  { name: "Payment gateways", text: "Checkout providers set up, tested and matched against orders." },
  { name: "Couriers and fulfillment", text: "Labels, service rules and tracking numbers passed in both directions." },
  { name: "REST APIs and webhooks", text: "Direct connections where a platform offers one, with logs, retries and alerts." },
  { name: "Files and spreadsheets", text: "Scheduled CSV or XML imports for suppliers and warehouses without an API." },
];

export default function PlatformsPage() {
  return (
    <Sized page="platforms">
      <div className="sv-opened">
      <PageTop
        title={pageCopy.platforms.title}
        intro={pageCopy.platforms.description}
        crumbs={[{ label: "Platforms" }]}
        tone="stone"
        film="market"
        focus="55% 50%"
        shade="sv-shade-Listings"
        aside={<><div className="sv-rail-bar !bg-[#5f7389] lg:hidden" aria-hidden /><div className="sv-signs sv-street">{platforms.map((p) => <Sign key={p.slug} sign={p} />)}</div></>}
      />

      <section className="on-stone sheet-top z-10 bg-sage text-ink">
        <div className="wrap band">
          <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-12">
            <h2 className="t-d1 lg:col-span-8">{sectionCopy.platforms.title}</h2>
            <p className="t-lead max-w-[44ch] font-[450] lg:col-span-4"><RichInline text={sectionCopy.platforms.description} /></p>
          </div>
          <div className="mt-12 lg:mt-16"><Connector /></div>
          <p className="t-small mt-8 max-w-[78ch]">Shown by what each platform&apos;s own interface allows. Some need approval or a certain seller plan, which we check first.</p>
        </div>
      </section>

      <section className="bg-paper" aria-label="Platform pages">
        <ul className="py-[var(--band-tight)]">
          {platforms.map((p) => (
            <li key={p.slug} className="border-b border-line last:border-0">
              <Link href={`/services/${p.slug}`} className="sv-roll block">
                <span className="wrap grid items-center gap-x-12 gap-y-3 py-6 sm:grid-cols-[11rem_1fr] lg:grid-cols-[14rem_1fr_minmax(0,26rem)] lg:py-7">
                  <span className="relative grid h-20 w-36 place-items-center rounded-full bg-white px-7 lg:h-24 lg:w-48 lg:px-10"><Image src={p.logo} alt="" width={140} height={60} className="max-h-10 w-auto max-w-full object-contain lg:max-h-12" /></span>
                  <span className="t-d2">{p.name}</span>
                  <span className="t-body max-w-[42ch] max-lg:sm:col-start-2">{p.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sv-pass on-stone bg-stone text-ink">
        <div className="sv-pass-film">
          <Film name="ride" fill focus="60% 50%" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(203_216_228/.95)_10%,rgb(203_216_228/.76)_55%,rgb(203_216_228/.3))]" aria-hidden />
        </div>
        <div className="sv-pass-text wrap pb-[clamp(5rem,9vw,9rem)] pt-[var(--band)]">
          <h2 className="t-h3 max-w-[20ch] text-steel">Everything around the sale</h2>
          <dl className="mt-6">
            {around.map((a) => (
              <div key={a.name} className="reason sv-pass-item">
                <dt className="t-d1">{a.name}</dt>
                <dd className="t-lead mt-4 max-w-[46ch] font-[450]"><RichInline text={a.text} /></dd>
              </div>
            ))}
          </dl>
          <p className="t-small mt-8 max-w-[70ch]">Platform names and logos belong to their owners. We work with these platforms for our clients; showing them does not mean an official partnership.</p>
        </div>
      </section>
      <CTA title={pageCopy.platforms.ctaTitle} description={pageCopy.platforms.ctaDescription} />
      </div>
    </Sized>
  );
}
