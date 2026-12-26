"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { ArticleMeta, BlogCard, type ArticleCard } from "@/components/shared/blog-card";
import { RichInline } from "@/components/shared/rich-text";
import { FilterBar } from "@/components/work/filter-bar";
import { ALL, useQueryFilter } from "@/components/work/use-query-filter";

/**
 * The Knowledge page: the first article of the list large, then the rest. Picking a topic
 * shows everything written on it, without the large one.
 */
export function BlogGrid({
  posts,
  topics,
  readMore,
}: {
  posts: ArticleCard[];
  /** "All" first. */
  topics: string[];
  readMore: string;
}) {
  const { active, choose, list, watcher } = useQueryFilter("category", topics);
  const all = active === ALL;
  const shown = all ? posts : posts.filter((p) => p.category === active);
  const lead = all ? shown[0] : undefined;
  const rest = lead ? shown.slice(1) : shown;
  // Two-across cards come first, just enough of them that the rows of three below are full.
  const large = Math.min(rest.length, [0, 4, 2][rest.length % 3]);

  return (
    <>
      {watcher}
      <FilterBar
        label="Filter articles by topic"
        values={topics}
        active={active}
        onChoose={choose}
        count={shown.length}
        noun={["article", "articles"]}
      />
      <div ref={list} className="filter-list mt-10 lg:mt-12">
        {lead ? (
          <div className="filter-item" style={{ "--item": `post-${lead.slug}` } as React.CSSProperties}>
            <Lead post={lead} readMore={readMore} />
          </div>
        ) : null}
        {rest.length ? (
          <>
            <h2 className={cn("display-2 is-compact text-ink", lead && "mt-16 border-t border-line pt-12 lg:mt-24 lg:pt-16")}>
              {all ? "More guides" : active}
            </h2>
            <ul className="mt-8 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:mt-10 lg:grid-cols-6 lg:gap-y-16">
              {rest.map((post, i) => (
                <li
                  key={post.slug}
                  className={cn("filter-item", i < large ? "lg:col-span-3" : "lg:col-span-2")}
                  style={{ "--item": `post-${post.slug}` } as React.CSSProperties}
                >
                  <BlogCard post={post} large={i < large} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </>
  );
}

function Lead({ post, readMore }: { post: ArticleCard; readMore: string }) {
  return (
    <article className="group relative grid items-center gap-x-14 gap-y-7 lg:grid-cols-12">
      <div className="frame relative aspect-video overflow-hidden rounded-2xl bg-wash lg:col-span-7 lg:rounded-3xl">
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <div className="lg:col-span-5">
        <ArticleMeta post={post} />
        <h2 className="display-2 mt-3 break-words text-ink">
          <Link
            href={`/blog/${post.slug}`}
            className="decoration-line-strong decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
          >
            {post.title}
          </Link>
        </h2>
        <p className="lead mt-4 text-ink-soft">
          <RichInline text={post.excerpt ?? ""} links={false} />
        </p>
        <span
          aria-hidden
          className="mt-7 inline-block font-semibold text-ink underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-accent-ink"
        >
          {readMore}
        </span>
      </div>
    </article>
  );
}
