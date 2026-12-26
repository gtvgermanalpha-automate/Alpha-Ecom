import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { buttonLabels, contactHref } from "@/lib/content";
import { Film } from "@/components/film/film";
import { Voices } from "@/components/type/voices";
import { RichInline } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";

type Crumb = { label: string; href?: string };

/** BreadcrumbList structured data matching the banner's visible trail. */
function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" } as Crumb, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: new URL(c.href, siteConfig.url).href } : {}),
    })),
  };
}

/**
 * The opening of an inner page, in one of three forms:
 *  - "backdrop": the page's film or photo fills the window, the title stands across its foot
 *  - "split": the title on midnight, the film in a leaning slab that runs off the right edge
 *  - "plain": a light page that opens with type alone
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  video,
  poster,
  mediaCaption,
  layout = "backdrop",
  cta = { label: buttonLabels.consultation, href: contactHref() },
  aside,
  focus,
  shared = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Photo (also the still frame shown before the film plays). */
  image?: string;
  /** Looping film. */
  video?: string;
  /** The film's own first frame, shown until it plays. Defaults to the photo. */
  poster?: string;
  /** What the film shows, for screen readers. Leave out when it is only atmosphere. */
  mediaCaption?: string;
  layout?: "backdrop" | "split" | "plain";
  /** The opening's button; null leaves it out. */
  cta?: { label: string; href: string } | null;
  /** "split" only: shown on the right instead of the film or photo. */
  aside?: React.ReactNode;
  /** Which part of the picture stays in view when it is cropped, e.g. "30% 50%". */
  focus?: string;
  /** The picture arrives from the link that opened the page (see motion/site-motion.tsx). */
  shared?: boolean;
  /** Extra content under the button (dates, figures, tags). */
  children?: React.ReactNode;
}) {
  const still = poster || image;
  const media = layout !== "plain" && (still || video);
  const long = title.length > 46;

  return (
    <section
      className={cn("page-open", `is-${media || aside ? layout : "plain"}`, media || aside ? "under-header on-dark" : null)}
    >
      {media && !(layout === "split" && aside) ? (
        <div className="page-open-media" {...(shared ? { "data-shared-to": "" } : {})}>
          <Film
            src={video}
            poster={still}
            fill
            priority
            label={mediaCaption}
            focus={focus}
            sizes={layout === "split" ? "(min-width: 64rem) 58vw, 100vw" : "100vw"}
          />
        </div>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbs)).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="page-open-trail">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          {breadcrumbs.map((c) => (
            <li key={c.label}>
              {c.href ? (
                <Link href={c.href}>{c.label}</Link>
              ) : (
                <span className="line-clamp-1" aria-current="page">
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="page-open-copy">
        {eyebrow ? <p className="settle mb-4 text-lg text-[color:var(--ink-soft)]" style={{ "--wait": "100ms" } as React.CSSProperties}>{eyebrow}</p> : null}
        <h1 className={cn("hero-title-lg", long && "is-long")}>
          <Voices text={title} rise />
        </h1>
        {description || cta || children ? (
          <div className="page-open-foot settle">
            {description ? (
              <p className="lead max-w-[34rem]">
                <RichInline text={description} light={Boolean(media || aside)} />
              </p>
            ) : null}
            {cta ? (
              <Button asChild variant={media || aside ? "cyan" : "default"} size="xl" className="shrink-0">
                <Link href={cta.href} data-magnet>
                  {cta.label}
                </Link>
              </Button>
            ) : null}
            {children}
          </div>
        ) : null}
      </div>
      {layout === "split" && aside ? <div className="page-open-aside">{aside}</div> : null}
    </section>
  );
}
