import type { Metadata } from "next";
import { Suspense } from "react";

import { sectionCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Connector } from "@/components/sections/connector";
import { EcosystemMap } from "@/components/sections/ecosystem-map";
import { Hero } from "@/components/sections/hero";
import { Approach, LatestGuides, Positioning, Questions, Reviews, ServicesSpread, WhyAlpha, WorkFeature } from "@/components/sections/home-sections";
import { Pipeline } from "@/components/sections/pipeline";
import { Sized } from "@/components/shared/sized";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  ...shareMeta("/"),
};

export default function HomePage() {
  return (
    <Sized page="home">
      <Hero />
      <Positioning />
      <section className="bg-white">
        <div className="wrap band">
          <div className="mb-14 grid gap-x-16 gap-y-5 md:mb-20 lg:grid-cols-12">
            <h2 className="t-h2 lg:col-span-6">{sectionCopy.ecosystem.title}</h2>
            <p className="t-lead self-end text-body lg:col-span-5 lg:col-start-8">{sectionCopy.ecosystem.description}</p>
          </div>
          {/* Each interactive part starts up on its own, so none of them holds up the first screen. */}
          <Suspense><EcosystemMap /></Suspense>
        </div>
      </section>
      <ServicesSpread />
      <section id="automation" className="on-dark bg-ink text-white">
        <div className="wrap band">
          <h2 className="t-d1 max-w-[13ch]">{sectionCopy.pipeline.title}</h2>
          <p className="t-lead mb-14 mt-7 max-w-[56ch] text-body-dark lg:mb-20">{sectionCopy.pipeline.description}</p>
          <Suspense><Pipeline /></Suspense>
        </div>
      </section>
      <section className="bg-paper">
        <div className="wrap band">
          <div className="mb-12 text-center">
            <h2 className="t-d2">{sectionCopy.platforms.title}</h2>
            <p className="t-lead mx-auto mt-4 max-w-[48ch] text-body">{sectionCopy.platforms.description}</p>
          </div>
          <Suspense><Connector /></Suspense>
        </div>
      </section>
      <WhyAlpha />
      <WorkFeature />
      <Approach />
      <Reviews />
      <LatestGuides />
      <Questions />
      <CTA />
    </Sized>
  );
}
