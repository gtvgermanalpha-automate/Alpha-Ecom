import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buttonLabels, insights, navLabels, pageCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { pageTitle, shareMeta } from "@/lib/og";
import { ORG_ID, absolute } from "@/lib/structured-data";
import { plainInline } from "@/lib/inline-text";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { BlogCard, articleCard } from "@/components/shared/blog-card";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks, bodyContents } from "@/components/shared/article-body";
import { RichInline } from "@/components/shared/rich-text";
import { Contents } from "@/components/knowledge/contents";
import { EnquiryPrompt } from "@/components/knowledge/enquiry-prompt";
import { isoDate } from "@/components/knowledge/meta";
import { serviceForTopic } from "@/components/work/service-match";

export function generateStaticParams() {
  return insights.filter((p) => p.slug).map((p) => ({ slug: p.slug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) return {};
  const title = post.seoTitle?.trim() || post.title;
  const description = post.seoDescription?.trim() || plainInline(post.excerpt ?? "");
  const publishedTime = isoDate(post.date);
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    ...shareMeta(`/blog/${post.slug}`, title, description, post.image, publishedTime ? { publishedTime } : {}),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  const body = bodyBlocks(post.body);
  const contents = bodyContents(body);
  const service = serviceForTopic(post.category);
  // The prompt stands before the section nearest the middle; a short piece has it at the end.
  const middle = contents.length >= 5 ? contents[Math.ceil(contents.length / 2)].at : -1;

  // Related guides: same topic first, then the rest in order.
  const others = insights.filter((p) => p.slug && p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  const datePublished = isoDate(post.date);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: plainInline(post.excerpt ?? ""),
    ...(post.image ? { image: [absolute(post.image)] } : {}),
    mainEntityOfPage: absolute(`/blog/${post.slug}`),
    author: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name },
    ...(datePublished ? { datePublished } : {}),
  };

  return (
    <Sized page="blog">
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[{ label: navLabels.blog, href: "/blog" }, { label: post.title }]}
        layout="split"
        cta={null}
        aside={
          post.image ? (
            <div className="frame frame-light relative aspect-video overflow-hidden rounded-2xl">
              <Image
                src={post.image}
                alt={post.imageAlt?.trim() || ""}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ) : undefined
        }
      >
        <p className="mt-7 flex flex-wrap gap-x-6 gap-y-1 text-white/75">
          {post.readingTime ? <span>{post.readingTime}</span> : null}
          {post.date?.trim() ? <span>{post.date}</span> : null}
        </p>
      </PageHero>

      <article className="read relative bg-background">
        <div className="read-line" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Container className="grid gap-x-16 gap-y-10 py-[clamp(2.5rem,2rem+3vw,5.5rem)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 lg:-mx-1 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:px-1">
              <Contents label="In this guide" entries={contents} />
              <Link
                href="/blog"
                className="mt-6 hidden min-h-11 items-center gap-2 font-semibold text-ink transition-colors hover:text-accent-ink lg:inline-flex"
              >
                <ArrowLeft className="size-4" aria-hidden /> {buttonLabels.viewAllArticles}
              </Link>
            </div>
          </div>

          <div className="reading min-w-0 lg:col-span-8">
            {body.length ? (
              <ArticleBody
                blocks={body}
                insert={middle >= 0 ? { before: middle, node: <EnquiryPrompt service={service} /> } : undefined}
              />
            ) : (
              <p className="text-lg leading-relaxed text-ink-soft">
                <RichInline text={post.excerpt ?? ""} />
              </p>
            )}
            {middle < 0 ? <EnquiryPrompt service={service} /> : null}
          </div>
        </Container>
      </article>

      {related.length ? (
        <Section tone="luster">
          <SectionHeading title="Keep reading" />
          <ul className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <BlogCard post={articleCard(p)} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
        service={service?.slug}
      />
    </Sized>
  );
}
