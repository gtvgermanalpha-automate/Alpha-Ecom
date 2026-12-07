import type { Metadata } from "next";

import { seo } from "@/lib/content";
import { Hero } from "@/components/sections/hero";
import { PartnerMarquee } from "@/components/sections/partner-marquee";
import { HomeIntro, HomeSectionNav } from "@/components/sections/home-intro";
import { HomeShowcase } from "@/components/sections/home-showcase";
import { ServicesGrid } from "@/components/sections/services";
import { SupportCards } from "@/components/sections/support-cards";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { FeaturedCase } from "@/components/sections/featured-case";
import { Performance } from "@/components/sections/performance";
import { HomeAbout } from "@/components/sections/home-about";
import { Process } from "@/components/sections/process";
import { WhyUs } from "@/components/sections/why-us";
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
      {/* The section switcher stays pinned while these three sections are on screen. */}
      <div>
        <HomeSectionNav />
        <HomeShowcase />
        <ServicesGrid compactHeading />
        <SupportCards />
        <PortfolioGrid limit={2} showFilters={false} heading />
      </div>
      <FeaturedCase />
      <Performance />
      <HomeAbout />
      <Process />
      <WhyUs />
      <Testimonials />
      <Insights />
      <FAQ />
      <CTA />
    </Sized>
  );
}
