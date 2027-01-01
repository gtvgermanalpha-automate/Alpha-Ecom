import Link from "next/link";
import * as React from "react";

import { siteConfig } from "@/lib/site";
import { cn, keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";

type Crumb = { label: string; href?: string };

const tones = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white on-dark",
  stone: "bg-stone text-ink on-stone",
};

/** Under the words when they sit on a film: solid where the text is, clear where the picture is. */
const shades = {
  ink: "bg-[linear-gradient(20deg,rgb(20_22_26/.94)_12%,rgb(20_22_26/.35)_52%,rgb(20_22_26/.55))]",
  stone: "bg-[linear-gradient(20deg,rgb(226_229_232/.95)_14%,rgb(226_229_232/.25)_58%,transparent)]",
};

/**
 * Opening of every inner page. With a film it fills most of the first screen and the words stand
 * at its foot; without one, the heading and intro share a coloured ground with `aside`.
 */
export function PageTop({
  title,
  intro,
  crumbs = [],
  tone = "paper",
  children,
  aside,
  film,
  focus,
  shade,
}: {
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  tone?: keyof typeof tones;
  /** Buttons and notes under the intro. */
  children?: React.ReactNode;
  /** The visual. Without one, the intro moves to the right-hand column. */
  aside?: React.ReactNode;
  /** Fills the opening. Use tone "ink" for night films and "stone" for day films. */
  film?: FilmName;
  focus?: string;
  /** Replaces the standard shade, as Tailwind classes. */
  shade?: string;
}) {
  const quiet = tone === "ink" ? (film ? "text-white/85" : "text-body-dark") : tone === "stone" ? "text-ink font-[450]" : "text-body";
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${siteConfig.url}${c.href}` } : {}),
    })),
  };

  return (
    <section data-ground={tone} className={cn("page-in relative overflow-clip", film ? "flex min-h-[min(86svh,54rem)] items-end pb-12 pt-[calc(var(--head)+16svh)] lg:pb-16" : "pb-16 pt-[calc(var(--head)+2rem)] lg:pb-24 lg:pt-[calc(var(--head)+3.25rem)]", tones[tone])}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      {film ? (
        <>
          <Film name={film} fill priority focus={focus} />
          <div className={cn("absolute inset-0", shade ?? shades[tone === "stone" ? "stone" : "ink"])} aria-hidden />
          <div className={cn("absolute inset-x-0 bottom-0 h-1/2", tone === "stone" ? "bg-[linear-gradient(0deg,rgb(226_229_232/.92)_12%,rgb(226_229_232/.62)_52%,rgb(226_229_232/0))]" : "bg-[linear-gradient(0deg,rgb(20_22_26/.92)_12%,rgb(20_22_26/.62)_52%,rgb(20_22_26/0))]")} aria-hidden />
        </>
      ) : null}
      <div className="wrap relative">
        {crumbs.length > 1 ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className={cn("t-small flex flex-wrap gap-x-2.5", quiet)}>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex gap-x-2.5">
                  {i > 0 ? <span aria-hidden>/</span> : null}
                  {c.href ? (
                    <Link href={c.href} className={cn("py-0.5 underline-offset-4 hover:underline", tone === "ink" ? "hover:text-white" : "hover:text-ink")}>
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="line-clamp-1">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className={cn("grid gap-x-16 gap-y-10 lg:grid-cols-12", aside ? "items-center" : "items-end")}>
          <div className={aside ? "lg:col-span-6" : "lg:col-span-8"}>
            <h1 className="t-d1">
              <span className="line"><span className="block">{keep(title)}</span></span>
            </h1>
            {aside && intro ? <p className={cn("t-lead mt-6 max-w-[54ch]", quiet)}>{keep(intro)}</p> : null}
            {aside && children ? <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
          </div>
          {aside ? (
            <div className="min-w-0 lg:col-span-6">{aside}</div>
          ) : (
            <div className="lg:col-span-4">
              {intro ? <p className={cn("t-lead max-w-[54ch]", quiet)}>{keep(intro)}</p> : null}
              {children ? <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
