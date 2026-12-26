"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Icon } from "@/lib/icons";
import {
  buttonLabels,
  projects,
  portfolioFilters,
  projectHref,
  projectSelection,
  serviceOf,
  type PortfolioService,
  type Project,
  sectionCopy,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import { SectionHeading, TwoTone } from "@/components/shared/section-heading";
import { CardArt } from "@/components/visuals/card-art";
import { RichInline } from "@/components/shared/rich-text";
import { plainInline } from "@/lib/inline-text";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The case study cards. Every card is a link to the project's own page
 * (/portfolio/<slug>); they show in the order of the CMS list.
 */
export function PortfolioGrid({
  limit,
  showFilters = true,
  heading = true,
}: {
  limit?: number;
  showFilters?: boolean;
  heading?: boolean;
}) {
  const [category, setCategory] = React.useState<"All" | PortfolioService>("All");
  const router = useRouter();

  const filtered = React.useMemo(() => {
    if (typeof limit === "number" && category === "All") return projectSelection(limit);
    const matched = category === "All" ? projects : projects.filter((p) => serviceOf(p) === category);
    return typeof limit === "number" ? matched.slice(0, limit) : matched;
  }, [category, limit]);

  // Older links such as /portfolio#northwind-home (they used to open a pop-up) go to the project's page.
  React.useEffect(() => {
    if (typeof limit === "number") return;
    const toPage = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const project = slug ? projects.find((p) => p.slug === slug) : undefined;
      if (project) router.replace(projectHref(project));
    };
    toPage();
    window.addEventListener("hashchange", toPage);
    return () => window.removeEventListener("hashchange", toPage);
  }, [limit, router]);

  return (
    <section
      id="case-studies"
      className={cn("scroll-mt-40 bg-background py-[clamp(3.5rem,2.5rem+4vw,6rem)]", showFilters && "deco-field")}
    >
      <div className="mx-auto w-full max-w-[72.5rem] px-5 sm:px-6">
        {heading ? (
          showFilters ? (
            <SectionHeading
              eyebrow={sectionCopy.caseStudies.eyebrow}
              title={sectionCopy.caseStudies.title}
              description={sectionCopy.caseStudies.description}
              className="mb-12"
            />
          ) : (
            <div className="mb-10 max-w-2xl">
              <h2 className="display-3 text-navy">
                <TwoTone text={`${sectionCopy.caseStudies.title}. ${plainInline(sectionCopy.caseStudies.description)}`} />
              </h2>
            </div>
          )
        ) : null}

        {showFilters ? (
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {portfolioFilters.map((cat) => {
              const isActive = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200",
                    isActive
                      ? "bg-midnight text-white"
                      : "border border-aster-200 bg-surface text-navy hover:border-navy"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        ) : null}

        <motion.div layout className="grid gap-x-8 gap-y-11 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex"
              >
                <Link
                  href={projectHref(project)}
                  aria-label={`Read the ${project.title} case study`}
                  className="surface surface-hover card-navy card-lift group flex w-full cursor-pointer flex-col overflow-hidden text-left"
                >
                  <CardFace project={project} />
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* On pages that show only a selection, the way to the full portfolio */}
        {typeof limit === "number" ? (
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">
                {buttonLabels.viewAllCaseStudies}{" "}
                <Icon name="arrow-up-right" className="size-4" aria-hidden />
              </Link>
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** What a case study card shows, whether it opens the pop-up or the project's own page. */
function CardFace({ project }: { project: Project }) {
  // The site gradient unless a card picture was uploaded for this project in the CMS.
  const picture = project.cardImage?.trim();
  return (
    <>
      {/* The client's name on the gradient or the card picture; the project photo is on its page. */}
      <div className="relative isolate aspect-[2/1] w-full overflow-hidden border-b border-luster-100 bg-habanero">
        {picture ? (
          <>
            {/* The picture always fills the frame; the wash keeps the name readable over it. */}
            <Image
              src={picture}
              alt=""
              fill
              sizes="(min-width: 768px) 36rem, 100vw"
              className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <span
              className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(60deg,rgba(6,40,54,0.94)_0%,rgba(6,40,54,0.62)_45%,rgba(6,40,54,0.1)_100%)]"
              aria-hidden
            />
          </>
        ) : (
          <CardArt
            variant={projects.indexOf(project)}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <h3 className="absolute inset-y-0 left-6 flex max-w-[60%] items-center text-[clamp(1.5rem,1.15rem+1.3vw,2.125rem)] font-semibold leading-[1.1] tracking-tight text-white [text-shadow:0_1px_12px_rgba(11,11,46,0.45)] sm:left-7">
          {project.title}
        </h3>
        {project.results?.[0] ? (
          <span className="card-stat absolute bottom-4 right-4">
            <strong>{project.results[0].value}</strong>
            {project.results[0].label}
          </span>
        ) : null}
      </div>

      <div className="flex w-full flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            <RichInline text={project.excerpt} links={false} />
          </p>
          <span className="arrow-badge size-9 shrink-0 border border-navy/15 text-navy transition-colors duration-200 group-hover:border-[#0a5e67] group-hover:bg-(image:--accent-fill) group-hover:text-white">
            <Icon name="arrow-up-right" className="size-4" />
          </span>
        </div>
        {/* The service, then the first two tags. The platform and its logo show on the project's page. */}
        <div className="mt-6 border-t border-aster-100 pt-5">
          <ul className="flex flex-wrap gap-2">
            <li className="rounded-md bg-petrol-900 px-2.5 py-1 text-xs font-semibold text-white">{serviceOf(project)}</li>
            {(project.tags ?? []).slice(0, 2).map((tag) => (
              <li key={tag} className="rounded-md bg-aster-50 px-2.5 py-1 text-xs font-medium text-aster-700">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
