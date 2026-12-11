import type { Metadata } from "next";

import { seo } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { PartnerMarquee } from "@/components/sections/partner-marquee";
import { HomeIntro } from "@/components/sections/home-intro";
import { HomeShowcase } from "@/components/sections/home-showcase";
import { ServicesGrid } from "@/components/sections/services";
import { Performance } from "@/components/sections/performance";
import { HomeAbout } from "@/components/sections/home-about";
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
      <Hero />
      <PartnerMarquee />
      <HomeIntro />
      <HomeShowcase />
      <ServicesGrid compactHeading />
      <Performance />
      <HomeAbout />
      <Process />
      <Testimonials />
      <Insights />
      <FAQ />
      <CTA />
    </Sized>
  );
}
