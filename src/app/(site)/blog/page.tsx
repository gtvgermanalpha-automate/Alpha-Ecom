import "@/styles/company.css";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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

type Posts = typeof insights;

/** A strip of covers that slides sideways with the page. The same guides are listed below, so it is skipped by keyboards and screen readers. */
function Covers({ posts, from, to }: { posts: Posts; from: string; to: string }) {
  return (
    <div className="covers" style={{ "--from": from, "--to": to } as React.CSSProperties}>
      {posts.map((p) => (
        <Link key={p.slug} href={`/blog/${p.slug}`} tabIndex={-1} prefetch={false} className="cover">
          <Image src={p.image} alt="" fill sizes="(max-width: 1100px) 300px, 480px" className="object-cover" />
        </Link>
      ))}
    </div>
  );
}

export default function BlogIndexPage() {
  const [lead, ...rest] = insights;
  const half = Math.ceil(rest.length / 2);
  const subjects = [...new Set(rest.map((p) => p.category))];

  return (
    <Sized page="blog">
      <PageTop title={pageCopy.blog.title} intro={pageCopy.blog.description} crumbs={[{ label: "Guides" }]} tone="sky" />
      <div className="-mt-px space-y-[clamp(0.75rem,1.4vw,1.5rem)] ground overflow-clip bg-sky pb-[calc(5rem+var(--round))]" aria-hidden>
        <Covers posts={rest.slice(0, half)} from="-2%" to="-26%" />
        <Covers posts={rest.slice(half)} from="-30%" to="-4%" />
      </div>

      <section className="guides sheet-top z-10 bg-paper">
        {/* Subjects are plain choices and the list follows them in CSS, so it works before any script has loaded. */}
        <style dangerouslySetInnerHTML={{ __html: `${subjects.map((_, i) => `.guides:has(#subject-${i + 1}:checked) .guide-item:not([data-subject="${i + 1}"])`).join(",")}{display:none;opacity:0}` }} />
        <div className="wrap band">
          <h2 className="sr-only">Latest guide</h2>
          {lead ? <ArticleCard post={lead} wide /> : null}
          <div className="mb-10 mt-[clamp(4.5rem,9vw,8.5rem)] lg:mb-14">
            <h2 className="t-d2">All guides</h2>
            <fieldset className="mt-7">
              <legend className="sr-only">Show guides about</legend>
              <div className="flex flex-wrap gap-2">
                {["Everything", ...subjects].map((s, i) => (
                  <label key={s} className="pick"><input id={`subject-${i}`} type="radio" name="subject" defaultChecked={i === 0} className="sr-only" />{s}</label>
                ))}
              </div>
            </fieldset>
          </div>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 md:gap-y-16 xl:gap-x-16">
            {rest.map((post) => <li key={post.slug} className="guide-item" data-subject={subjects.indexOf(post.category) + 1}><ArticleCard post={post} /></li>)}
          </ul>
        </div>
      </section>
      <CTA title={pageCopy.blog.ctaTitle} description={pageCopy.blog.ctaDescription} />
    </Sized>
  );
}
