import * as React from "react";
import Link from "next/link";

import { projectHref, projects, testimonials, type Marketplace, type Project } from "@/lib/content";
import { projectFilm } from "@/lib/films";
import { cn } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { paragraphs } from "@/components/services/parts";

/**
 * Which case study backs up a service whose name isn't a portfolio
 * category of its own. Only honest matches: the story in the case study
 * must actually involve the service's kind of work.
 */
const RELATED: Record<string, string> = {
  // Harbor Goods: five channels run under one managed program.
  onbuy: "harbor-goods",
  "automation-workflows": "harbor-goods",
  // Vintage Loft: SEO-rich titles and +73% search visibility.
  "seo-services": "vintage-loft",
  "seo-services-for-ecommerce": "vintage-loft",
  // Glow Collective: creator network and LIVE events on TikTok.
  "social-media-marketing": "glow-collective",
  // Northwind Home: a profit-focused PPC program, ACoS down 34%.
  "ppc-and-paid-social": "northwind-home",
  // Brightline Tech: a custom Shopify build that doubled conversion.
  "seo-services-for-shopify": "brightline-tech",
  "web-development": "brightline-tech",
};

/** The case study shown on a service page, if one genuinely fits. */
export function proofFor(m: Marketplace): Project | null {
  return (
    (m.proofProject?.trim() ? projects.find((p) => p.slug === m.proofProject!.trim()) : undefined) ??
    projects.find((p) => p.category === m.name) ??
    projects.find((p) => p.slug === RELATED[m.slug]) ??
    null
  );
}

/**
 * One real case study on midnight: its picture or film cut at the logo's edge, the measured
 * results as large as the page allows and, when that client left a testimonial, their quote.
 */
export function ServiceProof({ project }: { project: Project }) {
  const results = (project.results ?? []).filter((r) => r.value?.trim() && r.label?.trim());
  const quote = testimonials.find((t) => t.company === project.title);
  const film = projectFilm(project);
  const still = film?.poster ?? project.image;
  const href = projectHref(project);

  return (
    <section className="pf on-dark" data-shared-scope>
      <div className={cn("pf-top", !still && "is-bare")}>
        {still ? (
          // The text link below opens the same page, so this one is left out of the tab order.
          <Link href={href} tabIndex={-1} aria-hidden data-tag="Open the case study" className="block">
            <div data-m="cut">
              <div className="slab-r pf-film" data-shared>
                <Film src={film?.src} poster={still} fill sizes="(min-width: 64rem) 50vw, 100vw" />
              </div>
            </div>
          </Link>
        ) : null}
        <div className="pf-words">
          <h2 className="text-lg font-normal tracking-[-0.015em] text-ink-soft">Results our clients measured</h2>
          <h3 className="display-2 is-compact mt-4">
            <Voices text={project.title} />
          </h3>
          <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-ink-soft">
            <RichInline text={project.excerpt} light />
          </p>
          <Link href={href} className="text-link mt-8">
            Read the {project.title} case study
          </Link>
        </div>
      </div>

      {results.length ? (
        <dl className={cn("pf-figures", results.length > 2 && "is-many")}>
          {results.map((r, i) => (
            // The label comes first in the page, as a term should, and shows under its figure.
            <div key={i}>
              <dt>{r.label}</dt>
              {/* A word such as "Achieved" is longer than a figure, so it is set smaller. */}
              <dd className={r.value.trim().length > 6 ? "is-word" : undefined}>{r.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {quote ? (
        <figure className="pf-quote">
          <blockquote>
            {paragraphs(`\u201c${quote.quote.trim()}\u201d`).map((p, i) => (
              <p key={i}>
                <RichInline text={p} light />
              </p>
            ))}
          </blockquote>
          <figcaption>
            <span className="text-ink">{quote.name}</span>, {quote.role}, {quote.company}
          </figcaption>
        </figure>
      ) : null}
    </section>
  );
}
