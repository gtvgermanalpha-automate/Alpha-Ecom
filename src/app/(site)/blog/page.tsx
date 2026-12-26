import type { Metadata } from "next";

import { buttonLabels, insights, navLabels, pageCopy, seo } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { articleCard } from "@/components/shared/blog-card";
import { BlogGrid } from "@/components/sections/blog-grid";
import { Film } from "@/components/film/film";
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
  const film = pageCopy.blog.video || undefined;
  const still = pageCopy.blog.poster || pageCopy.blog.image || undefined;
  const posts = insights.filter((p) => p.slug).map(articleCard);
  const topics = ["All", ...new Set(posts.map((p) => p.category).filter(Boolean))];

  return (
    <Sized page="blog">
      <div className="mag-open">
        <PageHero
          eyebrow={pageCopy.blog.eyebrow}
          title={pageCopy.blog.title}
          description={pageCopy.blog.description}
          breadcrumbs={[{ label: navLabels.blog }]}
          layout="plain"
          cta={null}
        >
          {still || film ? (
            <div className="mag-film slab-l">
              <Film src={film} poster={still} fill priority sizes="(min-width: 64rem) 44vw, 100vw" />
            </div>
          ) : null}
        </PageHero>
      </div>

      <BlogGrid posts={posts} topics={topics} readMore={buttonLabels.readMore} />

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
      />
    </Sized>
  );
}
