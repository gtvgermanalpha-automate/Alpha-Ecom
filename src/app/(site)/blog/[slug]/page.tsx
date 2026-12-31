import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as React from "react";

import { insights, pageCopy } from "@/lib/content";
import { slugify } from "@/lib/cms/limits";
import { shareMeta } from "@/lib/og";
import { siteConfig } from "@/lib/site";
import { ArticleCard } from "@/components/shared/article-card";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";
import { parseImageLine, RichInline } from "@/components/shared/rich-text";
import { Sized } from "@/components/shared/sized";
import { CTA } from "@/components/sections/cta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.filter((p) => p.slug).map((p) => ({ slug: p.slug as string }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) return {};
  const title = post.seoTitle?.trim() || post.title;
  const description = post.seoDescription?.trim() || post.excerpt;
  return { title, description, alternates: { canonical: `/blog/${post.slug}` }, ...shareMeta(`/blog/${post.slug}`, title, description) };
}

const plain = (s: string) => s.replace(/\*\*?|\[([^\]]+)\]\([^)]+\)/g, "$1").trim();
const idFor = (heading: string, i: number) => slugify(plain(heading)) || `part-${i}`;

/** Article body: "## …" = heading, "- …" = bullet, "| … |" = table, "![…](…)" = picture, else paragraph. */
function ArticleBody({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    const block = blocks[i];
    const key = out.length;
    const image = parseImageLine(block);
    if (isTableLine(block)) {
      const lines: string[] = [];
      while (i < blocks.length && isTableLine(blocks[i])) lines.push(blocks[i++]);
      out.push(<ComparisonTable key={key} {...parseTableLines(lines)} className="my-10" />);
    } else if (image) {
      out.push(
        <figure key={key} className="my-10">
          {/* Uploaded through the dashboard: its size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="w-full rounded-[10px]" />
        </figure>
      );
      i++;
    } else if (/^#{2,3} /.test(block)) {
      const deep = block.startsWith("### ");
      const text = block.replace(/^#+ /, "");
      out.push(React.createElement(deep ? "h3" : "h2", { key, id: idFor(text, i), className: deep ? "t-h4 mt-9" : "t-h3 mt-14" }, <RichInline text={text} />));
      i++;
    } else if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) items.push(blocks[i++].slice(2));
      out.push(
        <ul key={key} className="t-body mt-5 list-disc space-y-2.5 pl-5 text-body marker:text-volt">
          {items.map((it, j) => <li key={j} className="pl-1.5"><RichInline text={it} /></li>)}
        </ul>
      );
    } else {
      out.push(<p key={key} className="t-body mt-5 text-body"><RichInline text={block} /></p>);
      i++;
    }
  }
  return <>{out}</>;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  const body = post.body ?? [];
  const parts = body.map((b, i) => ({ b, i })).filter(({ b }) => b.startsWith("## ")).map(({ b, i }) => ({ id: idFor(b.slice(3), i), text: plain(b.slice(3)) }));
  const same = insights.filter((p) => p.slug !== slug && p.category === post.category);
  const related = [...same, ...insights.filter((p) => p.slug !== slug && p.category !== post.category)].slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription?.trim() || post.excerpt,
    image: `${siteConfig.url}${post.image}`,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    datePublished: post.date && !Number.isNaN(Date.parse(post.date)) ? new Date(`${post.date} UTC`).toISOString().slice(0, 10) : undefined,
  };

  return (
    <Sized page="blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="page-in bg-white">
        <header className="bg-mist pt-[calc(var(--head)+2rem)] lg:pt-[calc(var(--head)+3.25rem)]">
          <div className="wrap">
            <nav aria-label="Breadcrumb"><Link href="/blog" className="wire t-small">{pageCopy.blog.title}</Link></nav>
            <h1 className="t-d2 mt-7 max-w-[22ch]">{post.title}</h1>
            <p className="t-lead mt-6 max-w-[60ch] text-body">{post.excerpt}</p>
            <p className="t-small mt-6 pb-14 lg:pb-20">{[post.category, post.readingTime, post.date].filter(Boolean).join(", ")}</p>
          </div>
        </header>
        <div className="bg-[linear-gradient(var(--mist)_50%,#fff_50%)]">
          <div className="wrap"><div className="relative aspect-video overflow-hidden rounded-[10px] bg-ink lg:aspect-[1.85]"><Image src={post.image} alt="" fill priority sizes="(max-width: 1376px) 100vw, 1280px" className="object-cover" /></div></div>
        </div>
        <div className="wrap grid gap-x-16 pb-[clamp(4.5rem,9vw,8.5rem)] pt-12 lg:grid-cols-12 lg:pt-20">
          {parts.length > 1 ? (
            <aside className="lg:col-span-4">
              <details className="ask lg:hidden">
                <summary><span className="font-[560]">In this guide</span><span className="cross" aria-hidden /></summary>
                <ol className="space-y-1 pb-5">{parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="t-small block py-1.5 text-body">{p.text}</a></li>)}</ol>
              </details>
              <nav aria-label="In this guide" className="no-bar sticky top-28 hidden max-h-[calc(100dvh-9rem)] overflow-y-auto lg:block">
                <p className="t-small font-[560]">In this guide</p>
                <ol className="mt-3 border-l-[3px] border-mist">{parts.map((p) => <li key={p.id}><a href={`#${p.id}`} className="t-small -ml-[3px] block border-l-[3px] border-transparent py-1.5 pl-4 text-body transition-colors hover:border-volt hover:text-ink">{p.text}</a></li>)}</ol>
              </nav>
            </aside>
          ) : null}
          <div className={parts.length > 1 ? "max-w-[44rem] lg:col-span-8" : "mx-auto max-w-[44rem] lg:col-span-12"}>
            {body.length ? <ArticleBody blocks={body} /> : <p className="t-body text-body">{post.excerpt}</p>}
            <p className="t-small mt-14 border-t border-line pt-6 text-body">Written by the team at {siteConfig.legalName}</p>
          </div>
        </div>
      </article>
      {related.length ? (
        <section className="bg-paper">
          <div className="wrap band-tight">
            <h2 className="t-h2 mb-10">Read next</h2>
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">{related.map((p) => <ArticleCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      ) : null}
      <CTA title={pageCopy.blog.ctaTitle} description={pageCopy.blog.ctaDescription} />
    </Sized>
  );
}
