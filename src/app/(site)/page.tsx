import type { Metadata } from "next";

import { home, sectionCopy, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Hero, type Slide } from "@/components/sections/hero";
import { Approach, LatestGuides, PlatformBand, Positioning, Questions, Reviews, WhyAlpha, WorkFeature } from "@/components/sections/home-sections";
import { OrderBoard } from "@/components/sections/order-board";
import { Pipeline } from "@/components/sections/pipeline";
import { ServiceScenes } from "@/components/sections/service-scenes";
import { Sized } from "@/components/shared/sized";
import { WhenSeen } from "@/components/shared/when-seen";
import { RichInline } from "@/components/shared/rich-text";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  ...shareMeta("/"),
};

/** The studio picture behind each choice in the dashboard. An uploaded picture wins. */
const PICTURES: Record<string, Slide["picture"]> = { "Logo gate": "gate", Storefront: "shop", "Market stalls": "stalls", "Delivery van": "van", "Rising steps": "steps" };
const slides: Slide[] = [
  { title: home.title, text: home.subtitle, picture: "gate" },
  ...home.slides.map((s) => ({
    title: s.title,
    text: s.text,
    href: s.href,
    picture: (s.image ? (s.image as Slide["picture"]) : undefined) ?? PICTURES[s.picture] ?? "gate",
  })),
];

export default function HomePage() {
  return (
    <Sized page="home">
      <Hero slides={slides} />
      <Positioning />
      <ServiceScenes services={services} />
      {/* Each interactive part starts up as it comes near, so none of them holds up the first screen. */}
      <section id="automation" className="lit sheet-top z-10 bg-sky">
        <WhenSeen><Pipeline film heading={sectionCopy.pipeline.title} intro={sectionCopy.pipeline.description} /></WhenSeen>
        <div className="wrap band">
          <div className="mb-14 grid items-end gap-x-16 gap-y-5 lg:mb-20 lg:grid-cols-12">
            <h2 className="t-d1 lg:col-span-7">{sectionCopy.ecosystem.title}</h2>
            <p className="t-lead max-w-[44ch] text-body-dark lg:col-span-5"><RichInline text={sectionCopy.ecosystem.description} /></p>
          </div>
          <WhenSeen><OrderBoard /></WhenSeen>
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
