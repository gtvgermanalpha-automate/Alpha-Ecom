import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { projects, testimonials, type Marketplace, type Project } from "@/lib/content";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";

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
 * Client-results band: one real case study with its measured results and,
 * when that client left a testimonial, their quote beside the numbers.
 */
export function ServiceProof({ project, tone }: { project: Project; tone: "white" | "luster-strong" }) {
  const quote = testimonials.find((t) => t.company === project.title);

  return (
    <Section tone={tone}>
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card lg:grid lg:grid-cols-12">
          {/* The client and their store */}
          <div className="relative aspect-[16/10] sm:aspect-[21/10] lg:col-span-5 lg:aspect-auto">
            <Image
              src={project.image}
              alt={project.imageAlt?.trim() || `${project.title} — ${project.category} case study`}
              fill
              sizes="(min-width: 1024px) 26rem, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(10deg,rgba(4,29,39,0.92)_0%,rgba(4,29,39,0.45)_48%,rgba(4,29,39,0.06)_78%)]"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-2xl font-bold text-white">{project.title}</p>
              <p className="mt-1.5 max-w-md leading-relaxed text-white/85">{project.excerpt}</p>
            </div>
          </div>

          {/* What they measured */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            <span className="eyebrow">Results our clients measured</span>
            <div className="mt-7 grid max-w-lg grid-cols-2 gap-x-8 gap-y-7">
              {project.results.map((r) => (
                <div key={r.label}>
                  <div className="bg-accent-fill bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                    {r.value}
                  </div>
                  <div className="mt-1.5 font-semibold text-muted-foreground">{r.label}</div>
                </div>
              ))}
            </div>

            {quote ? (
              <figure className="mt-9 flex gap-4">
                <span className="w-1 shrink-0 rounded-full bg-accent-gradient" aria-hidden />
                <div>
                  <blockquote className="leading-relaxed text-navy">&ldquo;{quote.quote}&rdquo;</blockquote>
                  <figcaption className="mt-2.5 text-sm font-semibold text-muted-foreground">
                    {quote.name}, {quote.role}, {quote.company}
                  </figcaption>
                </div>
              </figure>
            ) : null}

            <Link
              href={`/portfolio#${project.slug}`}
              className="mt-8 inline-flex items-center gap-2 font-semibold text-habanero-600 transition-colors hover:text-petrol-700"
            >
              See the full case study <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
