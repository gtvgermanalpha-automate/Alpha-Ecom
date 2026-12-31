import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { pageCopy, platforms, searchServices, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Questions, ServicesSpread } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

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
      <PageTop title={pageCopy.services.title} intro={pageCopy.services.description} crumbs={[{ label: "Services" }]} />
      <ServicesSpread heading={false} />
      <section className="bg-white">
        <div className="wrap band grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2">By platform</h2>
            <ul className="mt-8">
              {platforms.map((p) => (
                <li key={p.slug} id={p.slug} className="border-t border-line last:border-b">
                  <Link href={`/services/${p.slug}`} className="group grid grid-cols-[6rem_1fr] items-center gap-6 py-5 sm:grid-cols-[8rem_1fr]">
                    <Image src={p.logo} alt="" width={120} height={48} className="max-h-10 w-auto max-w-full object-contain object-left" />
                    <span><span className="t-h4 block font-[560] group-hover:text-volt">{p.name}</span><span className="t-small text-body">{p.blurb}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="t-h2">Search and AI visibility</h2>
            <ul className="mt-8 space-y-8">
              {searchServices.map((s) => (
                <li key={s.slug} id={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group block">
                    <span className="t-h3 block font-[560] tracking-[-0.03em] group-hover:text-volt">{s.name}</span>
                    <span className="t-body mt-2 block text-body">{s.blurb}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Questions />
      <CTA title={pageCopy.services.ctaTitle} description={pageCopy.services.ctaDescription} />
    </Sized>
  );
}
