import Link from "next/link";

import { projectHref, projects, testimonials, type Marketplace, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/section";
import { RichInline } from "@/components/shared/rich-text";
import { flushClass, paragraphs, type Tone } from "@/components/services/parts";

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
 * One real case study with its measured results set large and, when that client left a
 * testimonial, their quote beside the story.
 */
export function ServiceProof({ project, tone, flush }: { project: Project; tone: Tone; flush?: boolean }) {
  const results = (project.results ?? []).filter((r) => r.value?.trim() && r.label?.trim());
  const quote = testimonials.find((t) => t.company === project.title);

  return (
    <Section tone={tone} className={flushClass(flush)}>
      <div className="border-t-2 border-ink pt-8 sm:pt-10">
        <h2 className="display-3">Results our clients measured</h2>

        {results.length ? (
          <dl
            className={cn(
              "mt-9 grid gap-x-10 gap-y-8 min-[26rem]:grid-cols-2",
              results.length === 3 && "lg:grid-cols-3",
              results.length > 3 && "lg:grid-cols-4"
            )}
          >
            {results.map((r, i) => (
              // The label comes first in the page, as a term should, and shows under its figure.
              <div key={i} className="flex flex-col-reverse justify-end gap-2.5">
                <dt className="max-w-[16rem] leading-snug text-ink-soft">{r.label}</dt>
                {/* A word such as "Achieved" is longer than a figure, so it is set a size smaller. */}
                <dd className={cn("text-ink", r.value.trim().length > 6 ? "display-1" : "figure")}>{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className={cn("mt-10 grid gap-x-16 gap-y-9 border-t border-line pt-8", quote && "lg:grid-cols-2")}>
          <div>
            <h3 className="text-xl">{project.title}</h3>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed text-ink-soft">
              <RichInline text={project.excerpt} />
            </p>
            <Link
              href={projectHref(project)}
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-accent-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent-ink"
            >
              Read the {project.title} case study
            </Link>
          </div>
          {quote ? (
            <figure>
              <blockquote className="space-y-3 text-lg leading-relaxed text-ink">
                {paragraphs(`\u201c${quote.quote.trim()}\u201d`).map((p, i) => (
                  <p key={i}>
                    <RichInline text={p} />
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-4 text-ink-soft">
                <span className="font-semibold text-ink">{quote.name}</span>, {quote.role}, {quote.company}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
