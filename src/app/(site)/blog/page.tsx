import type { Metadata } from "next";

import { insights, pageCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { ArticleCard } from "@/components/shared/article-card";
import { CTA } from "@/components/sections/cta";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

const { title, description } = seo.blog;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  ...shareMeta("/blog", title, description),
};

export default function BlogIndexPage() {
  const [lead, ...rest] = insights;
  return (
    <Sized page="blog">
      <PageTop title={pageCopy.blog.title} intro={pageCopy.blog.description} crumbs={[{ label: "Guides" }]} />
      <section className="bg-paper pb-[clamp(4.5rem,9vw,8.5rem)]">
        <h2 className="sr-only">All guides</h2>
        <div className="wrap">
          {lead ? <ArticleCard post={lead} wide /> : null}
          <div className="mt-14 grid gap-x-8 gap-y-7 sm:gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {rest.map((post) => <ArticleCard key={post.slug} post={post} />)}
          </div>
        </div>
      </section>
      <CTA title={pageCopy.blog.ctaTitle} description={pageCopy.blog.ctaDescription} />
    </Sized>
  );
}
