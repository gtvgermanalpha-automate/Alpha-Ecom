import type { Metadata } from "next";

import { homeContent, navLabels, pageCopy, seo } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { AboutSection } from "@/components/sections/about-section";
import { Awards } from "@/components/sections/awards";
import { WhyUs } from "@/components/sections/why-us";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Clip } from "@/components/shared/clip";
import { Container } from "@/components/shared/container";
import { Sized } from "@/components/shared/sized";
import { StoryAreas } from "@/components/knowledge/story-areas";

const title = seo.about.title;
const description = seo.about.description;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: "/about" },
  ...shareMeta("/about", title, description),
};

export default function AboutPage() {
  return (
    <Sized page="about">
      <PageHero
        eyebrow={pageCopy.about.eyebrow}
        title={pageCopy.about.title}
        description={pageCopy.about.description}
        breadcrumbs={[{ label: navLabels.about }]}
        image={pageCopy.about.image}
        video={pageCopy.about.video || undefined}
        poster={pageCopy.about.poster || undefined}
      />
      <AboutSection />

      {homeContent.showcaseVideo ? (
        <Container size="wide">
          <Clip
            src={homeContent.showcaseVideo}
            poster={homeContent.showcasePoster || undefined}
            label={homeContent.showcaseLabel}
            className="frame aspect-[4/3] w-full rounded-2xl sm:aspect-video lg:aspect-[2/1] lg:rounded-3xl"
            controlClassName="bottom-4 right-4 z-10 size-12 sm:bottom-6 sm:right-6"
          />
        </Container>
      ) : null}

      <StoryAreas />
      <WhyUs />
      <div className="bg-background py-[clamp(3rem,2.5rem+3vw,5.5rem)]">
        <Awards />
      </div>
      <Testimonials />
      <CTA
        title={pageCopy.about.ctaTitle || undefined}
        description={pageCopy.about.ctaDescription || undefined}
      />
    </Sized>
  );
}
