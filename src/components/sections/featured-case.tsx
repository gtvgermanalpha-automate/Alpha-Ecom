import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { projectHref, projects } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Featured case study on a cream band: a large image card with the project's
 * story, then its published results as a row of stat tiles. Shows the last
 * project in the CMS list that has results, and nothing if none has.
 */
export function FeaturedCase() {
  const project = [...projects].reverse().find((p) => p.results?.length);
  if (!project) return null;

  return (
    <section className="bg-luster-50 py-[clamp(3.5rem,2.5rem+4vw,6rem)]">
      <Container>
        <Reveal>
          <article className="grid overflow-hidden rounded-2xl bg-surface p-2 ring-1 ring-luster-100 lg:grid-cols-2">
            <div className="frame relative aspect-[4/3] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[24rem]">
              <Image
                src={project.image}
                alt={project.imageAlt?.trim() || `${project.title} project`}
                fill
                sizes="(min-width: 1024px) 36rem, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              {project.marketplaceLogo?.trim() ? (
                <span className="inline-flex h-10 items-center self-start rounded-lg bg-luster-50 px-3">
                  <Image
                    src={project.marketplaceLogo}
                    alt={project.category ? `${project.category} logo` : ""}
                    width={150}
                    height={44}
                    className="h-5 w-auto max-w-[6rem] object-contain"
                  />
                </span>
              ) : null}
              <h3 className="display-3 mt-6 text-navy">{project.title}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                <RichInline text={project.description} />
              </p>
              <Link
                href={projectHref(project)}
                className="group mt-8 inline-flex h-12 items-center gap-2.5 self-start rounded-lg bg-accent-fill pl-5 pr-3 text-[0.95rem] font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-habanero-700 active:scale-[0.97]"
              >
                Read case study
                <span className="arrow-badge bg-white text-midnight">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </div>
          </article>
        </Reveal>

        <RevealGroup as="ul" className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {project.results.slice(0, 3).map((result) => (
            <RevealItem as="li" key={result.label}>
              <div className="flex h-full min-h-[9.5rem] flex-col justify-between card-navy card-lift rounded-2xl bg-surface p-5 ring-1 ring-luster-100">
                <div className="flex items-start justify-between">
                  <p className="text-[clamp(2rem,1.5rem+1.6vw,2.75rem)] font-semibold leading-none tracking-tight text-habanero-600 tabular-nums">
                    {result.value}
                  </p>
                  <ArrowUpRight className="size-6 text-navy" aria-hidden />
                </div>
                <p className="text-sm text-navy/80">{result.label}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
