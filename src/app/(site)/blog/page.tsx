import type { Metadata } from "next";

import { buttonLabels, insights, navLabels, pageCopy, seo } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { Section } from "@/components/shared/section";
import { articleCard } from "@/components/shared/blog-card";
import { BlogGrid } from "@/components/sections/blog-grid";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";

const title = seo.blog.title;
const description = seo.blog.description;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: "/blog" },
  ...shareMeta("/blog", title, description),
};

export default function BlogIndexPage() {
  const posts = insights.filter((p) => p.slug).map(articleCard);
  const topics = ["All", ...new Set(posts.map((p) => p.category).filter(Boolean))];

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
        layout="split"
        cta={null}
      />

      <Section tone="white" className="pt-[clamp(2.5rem,2rem+2vw,4rem)]">
        <BlogGrid posts={posts} topics={topics} readMore={buttonLabels.readMore} />
      </Section>

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
      />
    </Sized>
  );
}
