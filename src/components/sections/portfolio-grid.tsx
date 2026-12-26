"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import type { FilmSource } from "@/lib/films";
import { RichInline } from "@/components/shared/rich-text";
import { FilterBar } from "@/components/work/filter-bar";
import { ProjectPicture } from "@/components/work/project-picture";
import { Results, type Result } from "@/components/work/results";
import { ALL, useQueryFilter } from "@/components/work/use-query-filter";

/** Only what an entry shows: the full write-ups stay on the server. */
export type ProjectRow = {
  slug: string;
  href: string;
  title: string;
  service: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  film?: FilmSource;
  results: Result[];
};

/** How each entry is hung, in turn: over the full wall, left, right, and as a wide strip. */
const HANGS = ["hang-full", "hang-left", "hang-right", "hang-strip"] as const;

/**
 * Every case study as an exhibition, in the dashboard's order. No two in a row are hung the same
 * way, and each leads straight to the project's own page.
 */
export function PortfolioGrid({ items, filters }: { items: ProjectRow[]; filters: string[] }) {
  const router = useRouter();
  const { active, choose, list, watcher } = useQueryFilter("service", filters);
  const shown = active === ALL ? items : items.filter((p) => p.service === active);

  // Older links point at /portfolio#<project>; each project has its own page now.
  React.useEffect(() => {
    const target = items.find((p) => p.slug === window.location.hash.slice(1));
    if (target) router.replace(target.href);
  }, [items, router]);

  return (
    <>
      {watcher}
      <div className="px-[clamp(1.25rem,2.6vw,3rem)]">
        <FilterBar
          label="Filter case studies by service"
          values={filters}
          active={active}
          onChoose={choose}
          count={shown.length}
          noun={["project", "projects"]}
        />
      </div>
      <div ref={list} className="filter-list">
        <ul className="hang">
          {shown.map((p, i) => (
            <li key={p.slug} className="filter-item" style={{ "--item": `work-${p.slug}` } as React.CSSProperties}>
              <Entry project={p} hang={HANGS[i % HANGS.length]} first={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Entry({ project: p, hang, first }: { project: ProjectRow; hang: (typeof HANGS)[number]; first: boolean }) {
  return (
    <article data-shared-scope>
      <Link href={p.href} className={`entry ${hang}`} data-tag="Open the case study">
        <div className="entry-picture" data-shared>
          <ProjectPicture
            src={p.image}
            film={p.film}
            alt={p.imageAlt}
            priority={first}
            sizes={hang === "hang-left" || hang === "hang-right" ? "(min-width: 64rem) 62vw, 100vw" : "100vw"}
            className="size-full"
          />
        </div>
        <div className={hang === "hang-full" ? "entry-words on-dark" : "entry-words"}>
          <p className="text-[1.0625rem] text-ink-soft">{p.service}</p>
          <h2 className={p.title.length > 24 ? "entry-title is-long" : "entry-title"}>{p.title}</h2>
          <p className="lead mt-4 max-w-[30rem] text-ink-soft">
            <RichInline text={p.excerpt} links={false} light={hang === "hang-full"} />
          </p>
          <Results results={p.results.slice(0, 2)} className="mt-7" />
        </div>
      </Link>
    </article>
  );
}
