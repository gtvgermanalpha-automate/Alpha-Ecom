import type { Metadata } from "next";

import { navLabels, seo, pageCopy } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { Section } from "@/components/shared/section";
import { BlogGrid } from "@/components/sections/blog-grid";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";

const title = seo.blog.title;
const description = seo.blog.description;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  ...shareMeta("/blog", title, description),
};

export default function BlogIndexPage() {
  return (
    <Sized page="blog">
      <PageHero
        eyebrow={pageCopy.blog.eyebrow}
        title={pageCopy.blog.title}
        description={pageCopy.blog.description}
        breadcrumbs={[{ label: navLabels.blog }]}
        image={pageCopy.blog.image}
        video={pageCopy.blog.video || undefined}
        poster={pageCopy.blog.poster || undefined}
      />

      <Section tone="white" className="deco-field">
        <BlogGrid />
      </Section>

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
      />
    </Sized>
  );
}
