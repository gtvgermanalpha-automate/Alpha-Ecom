import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { navLabels, projects, serviceOf, testimonials } from "@/lib/content";
import { slugify } from "@/lib/cms/limits";
import { siteConfig } from "@/lib/site";
import { shareMeta } from "@/lib/og";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Button } from "@/components/ui/button";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks, bodyHeadings } from "@/components/shared/article-body";
import { RichInline } from "@/components/shared/rich-text";
import { plainInline } from "@/lib/inline-text";

/** Every case study has a page: its summary, results and, when one is written, the full write-up. */
const pages = () => projects;

export function generateStaticParams() {
  return pages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = pages().find((p) => p.slug === slug);
  if (!project) return {};
  const title = project.seoTitle?.trim() || `${project.title} case study`;
  const description = project.seoDescription?.trim() || plainInline(project.excerpt);
  return {
    title,
    description,
    alternates: { canonical: `/portfolio/${project.slug}` },
    ...shareMeta(`/portfolio/${project.slug}`, title, description, project.image),
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = pages().find((p) => p.slug === slug);
  if (!project) notFound();

  const body = bodyBlocks(project.body);
  const headings = bodyHeadings(body);
  const toc = headings.length >= 3 ? headings : [];
  const results = (project.results ?? []).filter((r) => r.value?.trim() && r.label?.trim());
  const tags = (project.tags ?? []).filter((t) => t.trim());
  const logo = project.marketplaceLogo?.trim();
  // The client's own words, when the studio holds a testimonial from them.
  const quote = testimonials.find((t) => t.company === project.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: plainInline(project.excerpt),
    image: [new URL(project.image, siteConfig.url).href],
    mainEntityOfPage: new URL(`/portfolio/${project.slug}`, siteConfig.url).href,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <Sized page="caseStudies">
      <PageHero
        eyebrow={serviceOf(project)}
        title={project.title}
        description={project.excerpt}
        breadcrumbs={[{ label: navLabels.caseStudies, href: "/portfolio" }, { label: project.title }]}
        image={project.image}
      />

      <article className="bg-background py-16 lg:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Container className="max-w-3xl">
          {/* What the project was: service, platform (optional) and tags */}
          <ul className="flex flex-wrap items-center gap-2 border-b border-border pb-6">
            <li className="rounded-md bg-petrol-900 px-2.5 py-1 text-xs font-semibold text-white">
              {serviceOf(project)}
            </li>
            {project.category || logo ? (
              <li className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-navy ring-1 ring-border">
                {logo ? (
                  <Image
                    src={logo}
                    alt={project.category ? "" : "Platform logo"}
                    width={32}
                    height={32}
                    className="size-4 object-contain"
                  />
                ) : null}
                {project.category}
              </li>
            ) : null}
            {tags.map((tag) => (
              <li key={tag} className="rounded-md bg-aster-50 px-2.5 py-1 text-xs font-medium text-aster-700">
                {tag}
              </li>
            ))}
          </ul>

          {/* Measured results */}
          {results.length ? (
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
              {results.map((r) => (
                <div key={r.label} className="rounded-xl bg-aster-50 p-5 ring-1 ring-aster-100">
                  <dd className="bg-accent-fill bg-clip-text font-display text-3xl font-extrabold text-transparent">
                    {r.value}
                  </dd>
                  <dt className="mt-1 text-sm font-medium text-muted-foreground">{r.label}</dt>
                </div>
              ))}
            </dl>
          ) : null}

          {project.description?.trim() ? (
            <p className="mt-8 text-lg font-medium leading-relaxed text-navy sm:text-xl">
              <RichInline text={project.description} />
            </p>
          ) : null}

          {/* jump links */}
          {toc.length ? (
            <nav
              aria-label="In this case study"
              className="mt-8 rounded-2xl bg-surface p-6 ring-1 ring-luster-100 sm:p-7"
            >
              <p className="eyebrow">In this case study</p>
              <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {toc.map((t) => (
                  <li key={t}>
                    <a
                      href={`#${slugify(t)}`}
                      className="group inline-flex items-start gap-2.5 text-[0.95rem] font-medium leading-snug text-navy/80 transition-colors hover:text-habanero-600"
                    >
                      <span className="mt-[0.45em] h-px w-4 shrink-0 bg-habanero-600/70" aria-hidden />
                      {t}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <ArticleBody blocks={body} />

          {quote ? (
            <figure className="mt-12 flex gap-4">
              <span className="w-1 shrink-0 rounded-full bg-accent-gradient" aria-hidden />
              <div>
                <blockquote className="text-lg leading-relaxed text-navy">
                  &ldquo;<RichInline text={quote.quote} />&rdquo;
                </blockquote>
                <figcaption className="mt-2.5 text-sm font-semibold text-muted-foreground">
                  {quote.name}, {quote.role}, {quote.company}
                </figcaption>
              </div>
            </figure>
          ) : null}

          {/* footer actions */}
          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Button asChild variant="outline">
              <Link href="/portfolio">
                <ArrowLeft className="size-4" /> All case studies
              </Link>
            </Button>
            <Button asChild>
              <Link href="/contact">
                Start a similar project <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </article>

      <CTA />
    </Sized>
  );
}
