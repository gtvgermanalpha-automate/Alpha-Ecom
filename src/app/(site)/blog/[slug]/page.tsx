import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { buttonLabels, insights, navLabels, pageCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { pageTitle, shareMeta } from "@/lib/og";
import { ORG_ID, absolute } from "@/lib/structured-data";
import { plainInline } from "@/lib/inline-text";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks, bodyContents } from "@/components/shared/article-body";
import { RichInline } from "@/components/shared/rich-text";
import { Contents } from "@/components/knowledge/contents";
import { EnquiryPrompt } from "@/components/knowledge/enquiry-prompt";
import { isoDate, titleVoices } from "@/components/knowledge/meta";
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
  const half = body.length / 2;
  const middle =
    contents.length >= 5
      ? contents
          .filter((h) => h.level === 2)
          .slice(1)
          .reduce((best, h) => (best < 0 || Math.abs(h.at - half) < Math.abs(best - half) ? h.at : best), -1)
      : -1;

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
      <div className="article-open">
        <PageHero
          eyebrow={post.category}
          title={titleVoices(post.title)}
          description={post.excerpt}
          breadcrumbs={[{ label: navLabels.blog, href: "/blog" }, { label: post.title }]}
          layout="plain"
          cta={null}
        >
          {post.readingTime || post.date?.trim() ? (
            <p className="text-lg text-ink-soft lg:text-right">
              {post.readingTime ? <span className="block">{post.readingTime}</span> : null}
              {post.date?.trim() ? <span className="block">{post.date}</span> : null}
            </p>
          ) : null}
        </PageHero>
        {post.image ? (
          <div className="article-cover" data-shared-to="">
            <Image src={post.image} alt={post.imageAlt?.trim() || ""} fill priority fetchPriority="high" sizes="(min-width: 64rem) 80vw, 100vw" className="object-cover" />
          </div>
        ) : null}
      </div>

      <article className="read relative bg-background">
        <div className="read-line" aria-hidden />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="longread">
          <div>
            <div className="lg:sticky lg:top-24 lg:-mx-1 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:px-1">
              <Contents label="In this guide" entries={contents} />
              <div className="mt-8 max-lg:hidden">
                <Link href="/blog" className="text-link">
                  {buttonLabels.viewAllArticles}
                </Link>
              </div>
            </div>
          </div>

          <div className="reading min-w-0">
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
        </div>
      </article>

      {related.length ? (
        <section className="bg-wash py-[var(--sec)]">
          <Container size="wide">
            <h2 className="font-serif text-[clamp(2.5rem,1.6rem+2.4vw,4.5rem)] leading-none tracking-[-0.035em]">Keep reading</h2>
            <ul className="next-reads mt-[var(--gap-m)]">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`}>
                    <h3>{p.title}</h3>
                    <span className="text-[1.125rem] text-ink-soft">
                      {p.category ? <span className="block text-accent-ink">{p.category}</span> : null}
                      {p.readingTime ? <span className="block">{p.readingTime}</span> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CTA
        title={pageCopy.blog.ctaTitle || undefined}
        description={pageCopy.blog.ctaDescription || undefined}
        service={service?.slug}
      />
    </Sized>
  );
}
