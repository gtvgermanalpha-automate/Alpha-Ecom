import type { Metadata } from "next";

import { seo } from "@/lib/content";
import { websiteData } from "@/lib/structured-data";
import { Hero } from "@/components/sections/hero";
import { PartnerMarquee } from "@/components/sections/partner-marquee";
import { ServiceAreas } from "@/components/home/service-areas";
import { Performance } from "@/components/sections/performance";
import { Work } from "@/components/home/work";
import { Process } from "@/components/sections/process";
import { Testimonials } from "@/components/sections/testimonials";
import { Insights } from "@/components/sections/insights";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";

export const metadata: Metadata = {
  description: seo.home.description,
};

export default function HomePage() {
  return (
    <Sized page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData()) }} />
      <Hero />
      <PartnerMarquee />
      <ServiceAreas />
      <Performance />
      <Work />
      <Process />
      <Testimonials />
      <Insights />
      <FAQ structuredData tone="mist" />
      <CTA />
    </Sized>
  );
}
