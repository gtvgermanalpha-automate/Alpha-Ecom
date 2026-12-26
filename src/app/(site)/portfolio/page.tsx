import type { Metadata } from "next";

import { navLabels, pageCopy, portfolioFilters, projectHref, projects, seo, serviceOf } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { PortfolioGrid, type ProjectRow } from "@/components/sections/portfolio-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";
import { projectFilm } from "@/lib/films";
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
    film: projectFilm(p),
    results: filledResults(p.results),
  }));

  return (
    <Sized page="caseStudies">
      <PageHero
        eyebrow={pageCopy.caseStudies.eyebrow}
        title={pageCopy.caseStudies.title}
        description={pageCopy.caseStudies.description}
        breadcrumbs={[{ label: navLabels.caseStudies }]}
        // The projects themselves are the pictures here, so the page opens with type alone.
        layout="plain"
        cta={null}
      />
      <section id="case-studies" className="scroll-mt-16 pt-[clamp(1rem,3vw,3rem)]">
        <PortfolioGrid items={items} filters={portfolioFilters} />
      </section>
      <Testimonials />
      <CTA
        title={pageCopy.caseStudies.ctaTitle || undefined}
        description={pageCopy.caseStudies.ctaDescription || undefined}
      />
    </Sized>
  );
}
