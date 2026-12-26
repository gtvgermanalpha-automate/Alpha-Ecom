"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { ArticleMeta, type ArticleCard } from "@/components/shared/blog-card";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { titleVoices } from "@/components/knowledge/meta";
import { FilterBar } from "@/components/work/filter-bar";
import { ALL, useQueryFilter } from "@/components/work/use-query-filter";

/** How the stories are set, in turn: a wide one, two of unlike size, two lines of type, then mirrored. */
const SETS = [
  "story-spread",
  "story-big",
  "story-small",
  "story-line",
  "story-line story-flipped",
  "story-spread story-flipped",
  "story-small story-flipped",
  "story-big story-flipped",
  "story-line",
  "story-line story-flipped",
];
/** The first of two that share a row. */
const OPENS_ROW = new Set([1, 6]);

function setOf(i: number, count: number) {
  const at = i % SETS.length;
  // Without a neighbour half a row would stand empty.
  return OPENS_ROW.has(at) && i === count - 1 ? "story-line" : SETS[at];
}

const SIZES: Record<string, string> = {
  "story-spread": "(min-width: 64rem) 57vw, 100vw",
  "story-big": "(min-width: 64rem) 56vw, 100vw",
  "story-small": "(min-width: 64rem) 32vw, 82vw",
  "story-line": "(min-width: 64rem) 23vw, 62vw",
};

/**
 * The Knowledge page: the first article of the list as the lead story, then the rest set like a
 * magazine's index. Picking a topic shows everything written on it, without the lead.
 * The covers have words on them, so they always show whole, at 16:9.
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

  return (
    <section className="mag">
      {watcher}
      <div className="px-[var(--gut)]">
        <FilterBar
          label="Filter articles by topic"
          values={topics}
          active={active}
          onChoose={choose}
          count={shown.length}
          noun={["article", "articles"]}
        />
      </div>
      <div ref={list} className="filter-list">
        {lead ? (
          <div className="filter-item" style={{ "--item": `post-${lead.slug}` } as React.CSSProperties}>
            <Lead post={lead} readMore={readMore} />
          </div>
        ) : null}
        {rest.length ? (
          <>
            <h2 className="display-3 mb-[clamp(1.5rem,3vw,3rem)] mt-[clamp(2.5rem,5vw,5rem)] px-[var(--gut)] first:mt-[clamp(1.75rem,3vw,3rem)]">
              {all ? "More guides" : active}
            </h2>
            <ul className="stories">
              {rest.map((post, i) => (
                <li key={post.slug} className="filter-item" style={{ "--item": `post-${post.slug}` } as React.CSSProperties}>
                  <Story post={post} set={setOf(i, rest.length)} />
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  );
}

function Lead({ post, readMore }: { post: ArticleCard; readMore: string }) {
  return (
    <article className="lead-story" data-shared-scope data-tag="Read the article">
      <h2 className={post.title.length > 64 ? "lead-title mag-title is-long" : "lead-title mag-title"}>
        <Link href={`/blog/${post.slug}`}>
          <Voices text={titleVoices(post.title)} />
        </Link>
      </h2>
      <div className="lead-text">
        <ArticleMeta post={post} />
        {post.excerpt ? (
          <p className="lead mt-4 max-w-[34rem] text-ink-soft">
            <RichInline text={post.excerpt} links={false} />
          </p>
        ) : null}
        <span aria-hidden className="text-link mt-6">
          {readMore}
        </span>
      </div>
      {post.image ? (
        <div className="lead-cover" data-m="cut">
          <div className="relative aspect-video" data-shared>
            <Image src={post.image} alt="" fill sizes="(min-width: 64rem) 70vw, 100vw" className="object-cover" />
          </div>
        </div>
      ) : null}
    </article>
  );
}

function Story({ post, set }: { post: ArticleCard; set: string }) {
  return (
    <article className={`story ${set}`} data-shared-scope data-tag="Read the article">
      <div>
        <ArticleMeta post={post} />
        <h3 className="story-title mag-title mt-3">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.excerpt ? (
          <p className="mt-4 line-clamp-3 max-w-[36rem] leading-relaxed text-ink-soft">
            <RichInline text={post.excerpt} links={false} />
          </p>
        ) : null}
      </div>
      {post.image ? (
        <div className="story-cover" data-shared>
          <Image src={post.image} alt="" fill sizes={SIZES[set.split(" ")[0]]} className="object-cover" />
        </div>
      ) : null}
    </article>
  );
}
