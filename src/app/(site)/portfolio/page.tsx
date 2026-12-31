import type { Metadata } from "next";

import { pageCopy, projects, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { ProjectRow, Reviews } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

const { title, description } = seo.caseStudies;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  ...shareMeta("/portfolio", title, description),
};

export default function WorkPage() {
  return (
    <Sized page="caseStudies">
      <PageTop title={pageCopy.caseStudies.title} intro={pageCopy.caseStudies.description} crumbs={[{ label: "Work" }]} />
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="wrap space-y-20 lg:space-y-32">
          {projects.map((p, i) => <ProjectRow key={p.slug} project={p} index={i} as="h2" />)}
        </div>
      </section>
      <Reviews />
      <CTA title={pageCopy.caseStudies.ctaTitle} description={pageCopy.caseStudies.ctaDescription} />
    </Sized>
  );
}
