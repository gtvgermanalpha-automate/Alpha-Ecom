import type { Metadata } from "next";

import { insights, navLabels, seo, pageCopy } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { Section } from "@/components/shared/section";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { BlogCard } from "@/components/shared/blog-card";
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
        video="/videos/page-blog.mp4"
        poster="/videos/posters/page-blog.jpg"
      />

      <Section tone="white">
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {insights.map((post) => (
            <RevealItem key={post.slug}>
              <BlogCard post={post} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
      />
    </Sized>
  );
}
