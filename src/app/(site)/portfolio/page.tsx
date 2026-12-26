import type { Metadata } from "next";

import { navLabels, pageCopy, portfolioFilters, projectHref, projects, seo, serviceOf } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { PortfolioGrid, type ProjectRow } from "@/components/sections/portfolio-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { Section } from "@/components/shared/section";
import { Sized } from "@/components/shared/sized";
import { filledResults } from "@/components/work/results";

const title = seo.caseStudies.title;
const description = seo.caseStudies.description;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: "/portfolio" },
  ...shareMeta("/portfolio", title, description),
};

export default function PortfolioPage() {
  const items: ProjectRow[] = projects.map((p) => ({
    slug: p.slug,
    href: projectHref(p),
    title: p.title,
    service: serviceOf(p),
    excerpt: p.excerpt ?? "",
    image: p.image?.trim() ?? "",
    imageAlt: p.imageAlt?.trim() ?? "",
    results: filledResults(p.results),
  }));

  return (
    <Sized page="caseStudies">
      <PageHero
        eyebrow={pageCopy.caseStudies.eyebrow}
        title={pageCopy.caseStudies.title}
        description={pageCopy.caseStudies.description}
        breadcrumbs={[{ label: navLabels.caseStudies }]}
        image={pageCopy.caseStudies.image}
        video={pageCopy.caseStudies.video || undefined}
        poster={pageCopy.caseStudies.poster || undefined}
      />
      <Section tone="white" id="case-studies" className="pt-[clamp(2.5rem,2rem+2vw,4rem)]">
        <PortfolioGrid items={items} filters={portfolioFilters} />
      </Section>
      <Testimonials />
      <CTA
        title={pageCopy.caseStudies.ctaTitle || undefined}
        description={pageCopy.caseStudies.ctaDescription || undefined}
      />
    </Sized>
  );
}
