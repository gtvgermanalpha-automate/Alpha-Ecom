import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock } from "lucide-react";

import { insights, navLabels } from "@/lib/content";
import { slugify } from "@/lib/cms/limits";
import { siteConfig } from "@/lib/site";
import { shareMeta } from "@/lib/og";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { BlogCard } from "@/components/shared/blog-card";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Sized } from "@/components/shared/sized";
import { RichInline, parseImageLine } from "@/components/shared/rich-text";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";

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
  const description = post.seoDescription?.trim() || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    ...shareMeta(`/blog/${post.slug}`, title, description, post.image),
  };
}

/** Render the article body: "## …" = heading, consecutive "- …" = bullet list, else paragraph. */
function ArticleBody({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    const block = blocks[i];
    if (isTableLine(block)) {
      const lines: string[] = [];
      while (i < blocks.length && isTableLine(blocks[i])) lines.push(blocks[i++]);
      const { columns, rows } = parseTableLines(lines);
      out.push(<ComparisonTable key={out.length} columns={columns} rows={rows} className="mt-8" />);
      continue;
    }
    const image = parseImageLine(block);
    if (image) {
      out.push(
        <figure key={out.length} className="mt-8">
          {/* Uploaded through the CMS: size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="w-full rounded-2xl border border-border"
          />
        </figure>
      );
      i++;
    } else if (block.startsWith("## ")) {
      const text = block.slice(3);
      out.push(
        <h2 key={out.length} id={slugify(text)} className="mt-12 scroll-mt-28 text-2xl font-bold text-navy">
          {text}
        </h2>
      );
      i++;
    } else if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) {
        items.push(blocks[i].slice(2));
        i++;
      }
      out.push(
        <ul key={out.length} className="mt-5 space-y-3">
          {items.map((it, j) => (
            <li key={j} className="flex items-start gap-3 text-navy/80">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-aster-100 text-aster-700">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span>
                <RichInline text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    } else {
      out.push(
        <p key={out.length} className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <RichInline text={block} />
        </p>
      );
      i++;
    }
  }
  return <>{out}</>;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  // Jump links, from the article's own section headings. The individual FAQ
  // questions after a "Frequently asked questions" heading stay out of the
  // panel (that heading is its last entry), and short pieces skip it entirely.
  const sections = (post.body ?? []).filter((b) => b.startsWith("## ")).map((b) => b.slice(3));
  const faqAt = sections.findIndex((t) => /frequently asked|faqs?\b/i.test(t));
  const entries = faqAt >= 0 ? sections.slice(0, faqAt + 1) : sections;
  const toc = entries.length >= 3 ? entries : [];

  // Related guides: same topic first, then the rest in order.
  const others = insights.filter((p) => p.slug !== slug);
  const related = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ].slice(0, 3);

  // Article structured data for search engines. The date is CMS free-text,
  // so it is only included when it parses as a real date.
  const parsedDate = post.date?.trim() ? new Date(post.date) : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [new URL(post.image, siteConfig.url).href],
    mainEntityOfPage: new URL(`/blog/${post.slug}`, siteConfig.url).href,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    ...(parsedDate && !Number.isNaN(parsedDate.getTime())
      ? { datePublished: parsedDate.toISOString().slice(0, 10) }
      : {}),
  };

  return (
    <Sized page="blog">
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[{ label: navLabels.blog, href: "/blog" }, { label: post.title }]}
        image={post.image}
      />

      <article className="bg-background py-16 lg:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Container className="max-w-3xl">
          {/* byline */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4" /> {post.readingTime}
            </span>
            {post.date ? (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" /> {post.date}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-full bg-midnight text-[0.6rem] font-bold text-white">
                A
              </span>
              By the Alpha Digital Solutions team
            </span>
          </div>

          {/* jump links */}
          {toc.length ? (
            <nav aria-label="In this guide" className="mt-8 rounded-2xl bg-surface p-6 ring-1 ring-luster-100 sm:p-7">
              <p className="eyebrow">In this guide</p>
              <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {toc.map((t) => (
                  <li key={t}>
                    <a
                      href={`#${slugify(t)}`}
                      className="group inline-flex items-start gap-2.5 text-[0.95rem] font-medium leading-snug text-navy/80 transition-colors hover:text-habanero-600"
                    >
                      <span className="mt-[0.45em] h-px w-4 shrink-0 bg-habanero-600/70" aria-hidden />
                      {t}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {/* body */}
          {post.body && post.body.length ? (
            <ArticleBody blocks={post.body} />
          ) : (
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
          )}

          {/* footer actions */}
          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Button asChild variant="outline">
              <Link href="/blog">
                <ArrowLeft className="size-4" /> All articles
              </Link>
            </Button>
            <Button asChild>
              <Link href="/contact">
                Get a free quote <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </article>

      {/* related */}
      {related.length ? (
        <Section tone="luster-strong">
          <SectionHeading eyebrow="Keep reading" title="More guides" className="mb-12" />
          <RevealGroup className="grid gap-6 md:grid-cols-3" stagger={0.08}>
            {related.map((post) => (
              <RevealItem key={post.slug}>
                <BlogCard post={post} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      ) : null}

      <CTA />
    </Sized>
  );
}
