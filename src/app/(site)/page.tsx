import type { Metadata } from "next";
import { Suspense } from "react";

import { about, home, sectionCopy, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Approach, LatestGuides, PlatformBand, Positioning, Questions, Reviews, WhyAlpha, WorkFeature } from "@/components/sections/home-sections";
import { OrderBoard } from "@/components/sections/order-board";
import { Pipeline } from "@/components/sections/pipeline";
import { ServiceScenes } from "@/components/sections/service-scenes";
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
      <Hero title={home.title} subtitle={home.subtitle} primary={home.primaryCta} secondary={home.secondaryCta} day={sectionCopy.day} figures={about.figures} />
      <Positioning />
      <ServiceScenes services={services} />
      {/* Each interactive part starts up on its own, so none of them holds up the first screen. */}
      <section id="automation" className="on-dark relative bg-ink text-white">
        <Suspense><Pipeline film heading={sectionCopy.pipeline.title} intro={sectionCopy.pipeline.description} /></Suspense>
        <div className="wrap band">
          <div className="mb-14 grid items-end gap-x-16 gap-y-5 lg:mb-20 lg:grid-cols-12">
            <h2 className="t-d1 lg:col-span-7">{sectionCopy.ecosystem.title}</h2>
            <p className="t-lead max-w-[44ch] text-body-dark lg:col-span-5">{sectionCopy.ecosystem.description}</p>
          </div>
          <Suspense><OrderBoard /></Suspense>
        </div>
      </section>
      <PlatformBand />
      <WorkFeature />
      <WhyAlpha />
      <Approach />
      <Reviews />
      <LatestGuides />
      <Questions />
      <CTA />
    </Sized>
  );
}
