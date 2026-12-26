import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { buttonLabels, contactHref, navLabels, pageCopy, projects, serviceOf, testimonials } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { pageTitle, shareMeta } from "@/lib/og";
import { ORG_ID, absolute } from "@/lib/structured-data";
import { plainInline } from "@/lib/inline-text";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks, bodyContents } from "@/components/shared/article-body";
import { RichInline } from "@/components/shared/rich-text";
import { Contents } from "@/components/knowledge/contents";
import { ProjectCard } from "@/components/work/project-card";
import { ProjectPicture } from "@/components/work/project-picture";
import { Results, filledResults } from "@/components/work/results";
import { serviceForProject } from "@/components/work/service-match";

/** Every case study has a page: its summary, results and, when one is written, the full write-up. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = project.seoTitle?.trim() || `${project.title} case study`;
  const description = project.seoDescription?.trim() || plainInline(project.excerpt ?? "");
  return {
    title: pageTitle(title),
    description,
    alternates: { canonical: `/portfolio/${project.slug}` },
    ...shareMeta(`/portfolio/${project.slug}`, title, description, project.image, {}),
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const service = serviceForProject(project);
  const serviceName = serviceOf(project);
  const image = project.image?.trim() ?? "";
  const logo = project.marketplaceLogo?.trim();
  const platform = project.category?.trim();
  const tags = (project.tags ?? []).filter((t) => t.trim());
  const results = filledResults(project.results);
  const [opening, ...summary] = (project.description ?? "").split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean);
  const body = bodyBlocks(project.body);
  // The client's own words, when the studio holds a testimonial from them.
  const quote = testimonials.find((t) => t.company === project.title);

  // Projects of the same service first, then the ones that follow in the list.
  const others = [...projects.slice(index + 1), ...projects.slice(0, index)];
  const same = others.filter((p) => serviceOf(p) === serviceName);
  const related = [...same, ...others.filter((p) => !same.includes(p))].slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: plainInline(project.excerpt ?? ""),
    ...(image ? { image: [absolute(image)] } : {}),
    mainEntityOfPage: absolute(`/portfolio/${project.slug}`),
    author: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: siteConfig.name },
  };

  return (
    <Sized page="caseStudies">
      <PageHero
        eyebrow={serviceName}
        title={project.title}
        description={project.excerpt}
        breadcrumbs={[{ label: navLabels.caseStudies, href: "/portfolio" }, { label: project.title }]}
        cta={{ label: buttonLabels.consultation, href: contactHref(service?.slug) }}
        layout="split"
        aside={
          <ProjectPicture
            src={image}
            alt={project.imageAlt?.trim()}
            variant={index}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="frame-light aspect-[3/2] rounded-2xl"
          />
        }
      />

      {results.length ? (
        <section aria-label="Results" className="border-b border-line bg-wash">
          <Container className="py-[clamp(2.5rem,2rem+2.5vw,4.5rem)]">
            <Results results={results} size="band" />
          </Container>
        </section>
      ) : null}

      <article className="bg-background">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Container className="grid gap-x-16 gap-y-12 py-[clamp(3rem,2.5rem+4vw,7rem)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 lg:-mx-1 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:px-1">
              <dl className="border-t border-line">
                <Fact label="Service">
                  {service ? (
                    <Link
                      href={`/services/${service.slug}`}
                      className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                    >
                      {serviceName}
                    </Link>
                  ) : (
                    serviceName
                  )}
                </Fact>
                {platform ? (
                  <Fact label="Platform">
                    <span className="inline-flex items-center gap-2.5">
                      {/* Some projects have their own picture saved as the logo; that is not one. */}
                      {logo && logo !== image ? (
                        <Image src={logo} alt="" width={48} height={48} className="size-6 object-contain" />
                      ) : null}
                      {platform}
                    </span>
                  </Fact>
                ) : null}
                {tags.length ? <Fact label="Scope">{tags.join(", ")}</Fact> : null}
              </dl>
              <div className="mt-8">
                <Contents label="In this case study" entries={bodyContents(body)} />
              </div>
              <Link
                href="/portfolio"
                className="mt-6 hidden min-h-11 items-center gap-2 font-semibold text-ink transition-colors hover:text-accent-ink lg:inline-flex"
              >
                <ArrowLeft className="size-4" aria-hidden /> {buttonLabels.viewAllCaseStudies}
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            {opening ? (
              <p
                className={cn(
                  "max-w-[41rem] font-medium leading-snug tracking-tight text-ink",
                  // Without a write-up this paragraph is the story, so it is set larger.
                  body.length ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
                )}
              >
                <RichInline text={opening} />
              </p>
            ) : null}
            {summary.map((text, i) => (
              <p key={i} className="mt-5 max-w-[41rem] text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-relaxed">
                <RichInline text={text} />
              </p>
            ))}

            {body.length ? (
              <div className={cn("reading", opening && "mt-14 border-t border-line pt-14")}>
                <ArticleBody blocks={body} />
              </div>
            ) : null}

            {quote ? (
              <figure className="mt-14 border-t border-line pt-10">
                <blockquote className="display-3 max-w-[44rem] leading-snug text-ink">
                  &ldquo;
                  <RichInline text={quote.quote} />
                  &rdquo;
                </blockquote>
                <figcaption className="mt-5 text-ink-soft">
                  {[quote.name, quote.role, quote.company].filter(Boolean).join(", ")}
                </figcaption>
              </figure>
            ) : null}
          </div>
        </Container>
      </article>

      {related.length ? (
        <Section tone="luster">
          <SectionHeading title={related.every((p) => same.includes(p)) ? `More in ${serviceName}` : "More case studies"} />
          <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} variant={projects.indexOf(p)} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CTA
        title={pageCopy.caseStudies.ctaTitle || undefined}
        description={pageCopy.caseStudies.ctaDescription || undefined}
        service={service?.slug}
      />
    </Sized>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4 border-b border-line py-4">
      <dt className="text-ink-soft">{label}</dt>
      <dd className="font-semibold text-ink">{children}</dd>
    </div>
  );
}
