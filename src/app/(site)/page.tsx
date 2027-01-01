import type { Metadata } from "next";
import { Suspense } from "react";

import { home, sectionCopy, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Hero, type Slide } from "@/components/sections/hero";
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

/** The studio picture behind each choice in the dashboard. An uploaded picture wins. */
const PICTURES: Record<string, Slide["picture"]> = { Gates: "hero-gates", Storefront: "hero-store", Marketplace: "hero-market", "Production line": "hero-line", Climb: "hero-climb" };
const slides: Slide[] = [
  { title: home.title, text: home.subtitle, picture: "hero-gates" },
  ...home.slides.map((s) => ({
    title: s.title,
    text: s.text,
    href: s.href,
    picture: (s.image ? (s.image as Slide["picture"]) : undefined) ?? PICTURES[s.picture] ?? "hero-gates",
  })),
];

export default function HomePage() {
  return (
    <Sized page="home">
      <Hero slides={slides} />
      <Positioning />
      <ServiceScenes services={services} />
      {/* Each interactive part starts up on its own, so none of them holds up the first screen. */}
      <section id="automation" className="lit relative bg-sky">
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
