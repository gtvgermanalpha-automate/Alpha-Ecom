"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Icon } from "@/lib/icons";
import { useRouter } from "next/navigation";
import {
  buttonLabels,
  hasCasePage,
  projects,
  portfolioFilters,
  projectSelection,
  serviceOf,
  testimonials,
  type PortfolioService,
  type Project,
  sectionCopy,
} from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading, TwoTone } from "@/components/shared/section-heading";
import { CardArt } from "@/components/visuals/card-art";

const EASE = [0.22, 1, 0.36, 1] as const;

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
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const router = useRouter();

  const filtered = React.useMemo(() => {
    // A selection shows one case study per service first, so every service is represented.
    if (typeof limit === "number" && category === "All") return projectSelection(limit);
    const matched = category === "All" ? projects : projects.filter((p) => serviceOf(p) === category);
    return typeof limit === "number" ? matched.slice(0, limit) : matched;
  }, [category, limit]);

  const close = React.useCallback(() => {
    setActiveIndex(null);
    // Drop the "#project" part, so the same menu link opens it again.
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, []);
  const navigate = React.useCallback(
    (dir: number) =>
      setActiveIndex((i) => (i === null ? i : (i + dir + filtered.length) % filtered.length)),
    [filtered.length]
  );

  // A link such as /portfolio#northwind-home (the menu's case study cards) opens that project.
  React.useEffect(() => {
    if (typeof limit === "number") return;
    const openFromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      const index = slug ? projects.findIndex((p) => p.slug === slug) : -1;
      if (index < 0) return;
      // A case study with a full write-up has its own page: older #links go there.
      if (hasCasePage(projects[index])) {
        router.replace(`/portfolio/${slug}`);
        return;
      }
      setCategory("All");
      setActiveIndex(index);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [limit, router]);

  // Keyboard controls + body scroll-lock while the lightbox is open.
  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") navigate(1);
      else if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex, close, navigate]);

  const active = activeIndex === null ? null : filtered[activeIndex];
  // The client's own words, when the studio holds a testimonial from them.
  const activeQuote = active ? testimonials.find((t) => t.company === active.title) : undefined;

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
                <TwoTone text={`${sectionCopy.caseStudies.title}. ${sectionCopy.caseStudies.description}`} />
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
                  onClick={() => {
                    setCategory(cat);
                    setActiveIndex(null);
                  }}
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
            {filtered.map((project, i) => {
              const cardCls =
                "surface surface-hover card-navy card-lift group flex cursor-pointer flex-col overflow-hidden text-left";
              const motionProps = {
                layout: true,
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.94 },
                transition: { duration: 0.35, ease: EASE },
              } as const;
              // A case study with a full write-up opens its own page; the others open the pop-up.
              return hasCasePage(project) ? (
                <motion.div key={project.slug} {...motionProps} className="flex">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    aria-label={`Read the ${project.title} case study`}
                    className={cn(cardCls, "w-full")}
                  >
                    <CardFace project={project} />
                  </Link>
                </motion.div>
              ) : (
                <motion.button
                  key={project.slug}
                  {...motionProps}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`View ${project.title} case study`}
                  className={cardCls}
                >
                  <CardFace project={project} />
                </motion.button>
              );
            })}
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

      {/* Lightbox */}
      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${active.title} case study`}
          >
            {/* backdrop */}
            <button
              type="button"
              aria-label="Close case study"
              onClick={close}
              className="absolute inset-0 bg-midnight/70 backdrop-blur-sm"
            />

            <motion.div
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-surface shadow-card ring-1 ring-navy/10"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {/* Close */}
              <button
                type="button"
                onClick={close}
                aria-label="Close case study"
                className="absolute right-4 top-4 z-20 grid size-10 place-items-center rounded-full bg-white/90 text-midnight ring-1 ring-border backdrop-blur transition-colors hover:bg-aster hover:text-midnight"
              >
                <Icon name="x" className="size-5" />
              </button>

              {/* Prev / Next */}
              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    aria-label="Previous case study"
                    className="absolute left-3 top-[calc(25%-1.25rem)] z-20 grid size-10 place-items-center rounded-full bg-white/90 text-midnight ring-1 ring-border backdrop-blur transition-colors hover:bg-aster hover:text-midnight lg:top-1/2 lg:-translate-y-1/2"
                  >
                    <Icon name="chevron-left" className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(1)}
                    aria-label="Next case study"
                    className="absolute right-3 top-[calc(25%-1.25rem)] z-20 grid size-10 place-items-center rounded-full bg-white/90 text-midnight ring-1 ring-border backdrop-blur transition-colors hover:bg-aster hover:text-midnight lg:top-1/2 lg:-translate-y-1/2"
                  >
                    <Icon name="chevron-right" className="size-5" />
                  </button>
                </>
              ) : null}

              <div className="grid lg:grid-cols-2">
                {/* Image */}
                <div className="relative aspect-[4/3] lg:aspect-auto">
                  <Image
                    src={active.image}
                    alt={active.imageAlt?.trim() || [active.title, active.category && `${active.category} project`].filter(Boolean).join(" — ")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col p-7 sm:p-9">
                  {/* The logo and the marketplace are optional: a website or SEO project may have neither. */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    {active.marketplaceLogo?.trim() ? (
                      <span className="grid size-9 place-items-center rounded-lg bg-white p-1 ring-1 ring-border">
                        <Image
                          src={active.marketplaceLogo}
                          alt={active.category ? `${active.category} logo` : ""}
                          width={28}
                          height={28}
                          className="size-7 object-contain"
                        />
                      </span>
                    ) : null}
                    <Badge variant="secondary">{serviceOf(active)}</Badge>
                    {active.category ? <Badge variant="outline">{active.category}</Badge> : null}
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-navy">{active.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{active.description}</p>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {(active.results ?? []).map((r) => (
                      <div key={r.label} className="rounded-xl bg-aster-50 p-4 ring-1 ring-aster-100">
                        <p className="bg-accent-fill bg-clip-text font-display text-2xl font-extrabold text-transparent">
                          {r.value}
                        </p>
                        <p className="mt-1 text-xs font-medium text-muted-foreground">{r.label}</p>
                      </div>
                    ))}
                  </div>

                  {activeQuote ? (
                    <figure className="mt-6 flex gap-3">
                      <span className="w-1 shrink-0 rounded-full bg-accent-gradient" aria-hidden />
                      <div>
                        <blockquote className="text-sm leading-relaxed text-navy">
                          &ldquo;{activeQuote.quote}&rdquo;
                        </blockquote>
                        <figcaption className="mt-2 text-xs font-semibold text-muted-foreground">
                          {activeQuote.name}, {activeQuote.role}, {activeQuote.company}
                        </figcaption>
                      </div>
                    </figure>
                  ) : null}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {(active.tags ?? []).map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {hasCasePage(active) ? (
                      <Button asChild className="w-full sm:w-auto">
                        <Link href={`/portfolio/${active.slug}`}>
                          Read the full case study <Icon name="arrow-up-right" className="size-4" />
                        </Link>
                      </Button>
                    ) : null}
                    <Button asChild variant={hasCasePage(active) ? "outline" : "default"} className="w-full sm:w-auto">
                      <Link href="/contact">
                        Start a similar project <Icon name="arrow-up-right" className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

/** What a case study card shows, whether it opens the pop-up or the project's own page. */
function CardFace({ project }: { project: Project }) {
  // The site gradient unless a card picture was uploaded for this project in the CMS.
  const picture = project.cardImage?.trim();
  return (
    <>
      {/* The client's name on the gradient or the card picture; the project photo is in the pop-up. */}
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
          <p className="max-w-xl leading-relaxed text-muted-foreground">{project.excerpt}</p>
          <span className="arrow-badge size-9 shrink-0 border border-navy/15 text-navy transition-colors duration-200 group-hover:border-[#0a5e67] group-hover:bg-(image:--accent-fill) group-hover:text-white">
            <Icon name="arrow-up-right" className="size-4" />
          </span>
        </div>
        {/* The service, then the first two tags. The marketplace logo shows only in the pop-up. */}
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
