import type { Metadata } from "next";

import { homeContent, navLabels, pageCopy, seo } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { AboutSection } from "@/components/sections/about-section";
import { Awards } from "@/components/sections/awards";
import { WhyUs } from "@/components/sections/why-us";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Film } from "@/components/film/film";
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
        <div className="tale-film" data-m="cut">
          <div className="absolute inset-0">
            <Film
              src={homeContent.showcaseVideo}
              poster={homeContent.showcasePoster || undefined}
              label={homeContent.showcaseLabel || undefined}
              fill
            />
          </div>
        </div>
      ) : null}

      <StoryAreas />
      <WhyUs />
      <Awards />
      <Testimonials />
      <CTA
        title={pageCopy.about.ctaTitle || undefined}
        description={pageCopy.about.ctaDescription || undefined}
      />
    </Sized>
  );
}
