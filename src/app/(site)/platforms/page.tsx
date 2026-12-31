import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { pageCopy, platforms, sectionCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { Connector } from "@/components/sections/connector";
import { CTA } from "@/components/sections/cta";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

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
      <PageTop title={pageCopy.platforms.title} intro={pageCopy.platforms.description} crumbs={[{ label: "Platforms" }]} />
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]">
        <ul className="wrap grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {platforms.map((p) => (
            <li key={p.slug}>
              <Link href={`/services/${p.slug}`} className="group flex h-full flex-col rounded-[10px] bg-white p-5 transition-shadow duration-300 hover:shadow-[inset_0_0_0_3px_var(--volt)] sm:p-8">
                <span className="grid h-24 place-items-center sm:h-36"><Image src={p.logo} alt="" width={190} height={84} className="max-h-16 w-auto max-w-[80%] object-contain sm:max-h-20" /></span>
                <span className="t-h4 mt-4 font-[560] group-hover:text-volt">{p.name}</span>
                <span className="t-small mt-1 hidden text-body sm:block">{p.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-mist">
        <div className="wrap band">
          <h2 className="t-d2">{sectionCopy.platforms.title}</h2>
          <p className="t-lead mb-12 mt-4 max-w-[48ch] text-body">{sectionCopy.platforms.description}</p>
          <Connector />
          <p className="t-note mt-10 text-body">Shown by what each platform&apos;s own interface allows. Some need approval or a certain seller plan, which we check first.</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-h2 max-w-[20ch]">Everything around the sale</h2>
          <dl className="mt-10">
            {around.map((a) => (
              <div key={a.name} className="grid gap-x-16 gap-y-1.5 border-t border-line py-6 last:border-b lg:grid-cols-12 lg:items-baseline">
                <dt className="t-h3 lg:col-span-5">{a.name}</dt><dd className="t-body text-body lg:col-span-7">{a.text}</dd>
              </div>
            ))}
          </dl>
          <p className="t-note mt-8 max-w-[70ch] text-body">Platform names and logos belong to their owners. We work with these platforms for our clients; showing them does not mean an official partnership.</p>
        </div>
      </section>
      <CTA title={pageCopy.platforms.ctaTitle} description={pageCopy.platforms.ctaDescription} />
    </Sized>
  );
}
