import "@/styles/company.css";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { insights, pageCopy } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { siteConfig } from "@/lib/site";
import { ArticleCard } from "@/components/shared/article-card";
import { RichInline } from "@/components/shared/rich-text";
import { ReadingRail } from "@/components/shared/reading-rail";
import { Sized } from "@/components/shared/sized";
import { CTA } from "@/components/sections/cta";
import { ArticleBody, bodyParts } from "@/components/shared/article-body";
import { plainInline } from "@/lib/inline-text";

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
  const description = post.seoDescription?.trim() || plainInline(post.excerpt);
  return { title, description, alternates: { canonical: `/blog/${post.slug}` }, ...shareMeta(`/blog/${post.slug}`, title, description) };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  const body = post.body ?? [];
  const parts = bodyParts(body);
  const minutes = Number(/\d+/.exec(post.readingTime)?.[0]) || undefined;
  const same = insights.filter((p) => p.slug !== slug && p.category === post.category);
  const [first, ...others] = [...same, ...insights.filter((p) => p.slug !== slug && p.category !== post.category)].slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription?.trim() || plainInline(post.excerpt),
    image: `${siteConfig.url}${post.image}`,
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    datePublished: post.date && !Number.isNaN(Date.parse(post.date)) ? new Date(`${post.date} UTC`).toISOString().slice(0, 10) : undefined,
  };

  return (
    <Sized page="blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="page-in bg-paper">
        <header data-ground="stone" className="on-stone bg-sky pt-[calc(var(--head)+2rem)] text-ink lg:pt-[calc(var(--head)+3rem)]">
          <div className="wrap">
            <nav aria-label="Breadcrumb"><Link href="/blog" className="wire t-small">{pageCopy.blog.title}</Link></nav>
            <h1 className="t-d1 mt-8 max-w-[17ch]"><span className="line"><span className="block">{post.title}</span></span></h1>
            <div className="mt-8 grid items-end gap-x-16 gap-y-7 pb-12 lg:mt-10 lg:grid-cols-12 lg:pb-16">
              <p className="t-lead max-w-[56ch] font-[450] lg:col-span-7"><RichInline text={post.excerpt} /></p>
              <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                {[post.category, post.readingTime, post.date].filter(Boolean).map((x) => <li key={x} className="t-small rounded-full bg-white px-4 py-2 font-[520]">{x}</li>)}
              </ul>
            </div>
          </div>
        </header>
        <div className="bg-[linear-gradient(var(--sky)_50%,var(--paper)_50%)]">
          <div className="wrap">
            {/* Covers uploaded in the dashboard often carry words, so they keep their full 16:9 and stay still. */}
            <div className={`frame relative aspect-video bg-stone ${post.image.startsWith("/uploads/") ? "" : "parallax lg:aspect-[2/1]"}`}><div className="still absolute inset-0"><Image src={post.image} alt={post.imageAlt ?? ""} fill priority sizes="(max-width: 1536px) 100vw, 1424px" className="object-cover" /></div></div>
          </div>
        </div>
        <div className="wrap grid gap-x-16 pb-[var(--band)] pt-12 lg:grid-cols-12 lg:pt-24">
          <aside className="lg:col-span-4 xl:col-span-4"><ReadingRail parts={parts} of="guide-text" title="In this guide" minutes={minutes} /></aside>
          <div className="min-w-0 max-w-[46rem] lg:col-span-8 xl:col-span-7 xl:col-start-6">
            <div id="guide-text" className="prose-body">{body.length ? <ArticleBody blocks={body} /> : <p><RichInline text={post.excerpt} /></p>}</div>
            <p className="t-small mt-16 border-t-2 border-ink pt-5 text-body">Written by the team at {siteConfig.legalName}</p>
          </div>
        </div>
      </article>
      {first ? (
        <section className="bg-mist">
          <div className="wrap band">
            <h2 className="t-d2 mb-10 lg:mb-14">Read next</h2>
            <ArticleCard post={first} wide />
            <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:mt-20 xl:gap-x-16">{others.map((p) => <ArticleCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      ) : null}
      <CTA title={pageCopy.blog.ctaTitle} description={pageCopy.blog.ctaDescription} />
    </Sized>
  );
}
