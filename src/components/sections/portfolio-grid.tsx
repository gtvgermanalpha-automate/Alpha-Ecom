"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";
import { FilterBar } from "@/components/work/filter-bar";
import { ProjectPicture } from "@/components/work/project-picture";
import { Results, type Result } from "@/components/work/results";
import { ALL, useQueryFilter } from "@/components/work/use-query-filter";

/** Only what a row shows: the full write-ups stay on the server. */
export type ProjectRow = {
  slug: string;
  href: string;
  title: string;
  service: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  results: Result[];
};

/**
 * Every case study as a wide row, in the dashboard's order. The rows take turns: picture left,
 * picture right, then one picture across the full width.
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
      <FilterBar
        label="Filter case studies by service"
        values={filters}
        active={active}
        onChoose={choose}
        count={shown.length}
        noun={["project", "projects"]}
      />
      <div ref={list} className="filter-list mt-10 lg:mt-14">
        <ul className="grid gap-y-16 lg:gap-y-28">
          {shown.map((p, i) => (
            <li key={p.slug} className="filter-item" style={{ "--item": `work-${p.slug}` } as React.CSSProperties}>
              <Row project={p} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function Row({ project: p, index }: { project: ProjectRow; index: number }) {
  const wide = index % 3 === 2;
  return (
    <article className="group relative grid gap-x-14 gap-y-7 lg:grid-cols-12 lg:items-center lg:gap-y-10">
      <ProjectPicture
        src={p.image}
        alt={p.imageAlt}
        variant={index}
        sizes={wide ? "(min-width: 1200px) 1112px, 100vw" : "(min-width: 1024px) 640px, 100vw"}
        className={cn(
          "rounded-2xl lg:rounded-3xl",
          wide ? "aspect-[3/2] sm:aspect-[2/1] lg:col-span-12" : "aspect-[3/2] lg:col-span-7 lg:aspect-[5/4]",
          index % 3 === 1 && "lg:order-2"
        )}
      />
      <div className={cn(wide ? "grid gap-x-14 lg:col-span-12 lg:grid-cols-12" : "lg:col-span-5")}>
        <div className={cn(wide && "lg:col-span-5")}>
          <p className="font-medium text-accent-ink">{p.service}</p>
          <h2 className="display-2 mt-2 break-words text-ink">
            <Link
              href={p.href}
              className="decoration-line-strong decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
            >
              {p.title}
            </Link>
          </h2>
        </div>
        <div className={cn(wide && "lg:col-span-7")}>
          <p className={cn("lead mt-4 max-w-[34rem] text-ink-soft", wide && "lg:mt-0")}>
            <RichInline text={p.excerpt} links={false} />
          </p>
          <Results results={p.results.slice(0, wide ? 4 : 2)} className="mt-7 border-t border-line pt-6" />
        </div>
      </div>
    </article>
  );
}
