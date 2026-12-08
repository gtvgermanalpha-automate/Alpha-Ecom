import type { Metadata } from "next";

import { seo, pageCopy } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { Capabilities } from "@/components/sections/capabilities";
import { PlatformTabs } from "@/components/sections/platform-tabs";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";

const title = seo.whatWeDo.title;
const description = seo.whatWeDo.description;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/what-we-do" },
  ...shareMeta("/what-we-do", title, description),
};

export default function WhatWeDoPage() {
  return (
    <Sized page="whatWeDo">
      <PageHero
        eyebrow={pageCopy.whatWeDo.eyebrow}
        title={pageCopy.whatWeDo.title}
        description={pageCopy.whatWeDo.description}
        breadcrumbs={[{ label: "What We Do" }]}
        variant="capabilities"
        image={pageCopy.whatWeDo.image}
        video="/videos/page-what-we-do.mp4"
        poster="/videos/posters/page-what-we-do.jpg"
      />
      <Capabilities />
      <PlatformTabs />
      <FAQ />
      <CTA
        title={pageCopy.whatWeDo.ctaTitle || undefined}
        description={pageCopy.whatWeDo.ctaDescription || undefined}
      />
    </Sized>
  );
}
