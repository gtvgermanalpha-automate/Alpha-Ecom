import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { buttonLabels, contactHref } from "@/lib/content";
import { BackdropClip } from "@/components/shared/backdrop-clip";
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
 * Banner at the top of inner pages, always on the dark ground, in one of three layouts:
 *  - "backdrop": the page's clip or photo fills the banner, the copy stands on it
 *  - "split": the copy on the left, the clip or photo in a frame on the right
 *  - "plain": copy only, low, for pages where the content below is the point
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
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Photo (also the still frame shown before the clip plays). */
  image?: string;
  /** Looping clip. */
  video?: string;
  /** The clip's own first frame, shown until it plays. Defaults to the photo. */
  poster?: string;
  /** What the clip shows, for screen readers. Defaults to the page title. */
  mediaCaption?: string;
  layout?: "backdrop" | "split" | "plain";
  /** The banner's button; null leaves it out. */
  cta?: { label: string; href: string } | null;
  /** "split" only: shown in the right half instead of the clip or photo. */
  aside?: React.ReactNode;
  /** Extra content under the button (dates, figures, tags). */
  children?: React.ReactNode;
}) {
  const still = poster || image;
  const media =
    layout !== "plain" && (still || video) ? (
      <>
        {still ? (
          <Image
            src={still}
            alt=""
            fill
            priority
            sizes={layout === "split" ? "(min-width: 1024px) 50vw, 100vw" : "100vw"}
            className="-z-20 object-cover"
          />
        ) : null}
        {video ? <BackdropClip src={video} label={mediaCaption ?? title} /> : null}
      </>
    ) : null;
  const split = layout === "split" && Boolean(aside || media);

  return (
    <section className="under-header on-dark relative isolate overflow-clip bg-petrol-800 text-white">
      {layout === "backdrop" && media ? (
        <>
          {media}
          {/* Darkest behind the copy, clear on the right, and a soft foot. */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,29,39,0.88)_0%,rgba(4,29,39,0.6)_45%,rgba(4,29,39,0.12)_80%),linear-gradient(0deg,rgba(4,29,39,0.6)_0%,transparent_45%)]"
            aria-hidden
          />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_100%_0%,rgba(28,222,225,0.16),transparent_70%)]"
          aria-hidden
        />
      )}

      <div
        className={cn(
          "mx-auto grid w-full max-w-[72.5rem] items-center gap-x-14 gap-y-10 px-5 pb-[clamp(3rem,2rem+4vw,6rem)] pt-6 sm:px-6",
          layout === "backdrop" && "min-h-[clamp(26rem,18rem+26vw,40rem)]",
          split && "lg:grid-cols-12"
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd(breadcrumbs)).replace(/</g, "\\u003c"),
          }}
        />
        <nav aria-label="Breadcrumb" className={cn("self-start", split && "lg:col-span-12")}>
          <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-white/75">
            <li>
              <Link href="/" className="inline-flex min-h-8 items-center transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((c) => (
              <li key={c.label} className="flex min-w-0 items-center gap-1.5">
                <ChevronRight className="size-3.5 shrink-0 text-white/50" aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="inline-flex min-h-8 items-center transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="line-clamp-1 text-white" aria-current="page">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className={cn(split && "lg:col-span-6")}>
          {eyebrow ? <p className="text-lg font-medium text-habanero">{eyebrow}</p> : null}
          <h1 className={cn("hero-title-lg max-w-[46rem] text-white", eyebrow && "mt-3")}>{title}</h1>
          {description ? (
            <p className="lead mt-6 max-w-[36rem] text-white/85">
              <RichInline text={description} light />
            </p>
          ) : null}
          {cta ? (
            <Button asChild variant="cyan" size="xl" className="mt-9">
              <Link href={cta.href}>
                {cta.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          ) : null}
          {children}
        </div>

        {split ? (
          <div className="lg:col-span-6">
            {aside ?? <div className="frame frame-light relative isolate aspect-[4/3] overflow-hidden rounded-2xl">{media}</div>}
          </div>
        ) : null}
      </div>
    </section>
  );
}
