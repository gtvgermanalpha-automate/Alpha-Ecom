import Link from "next/link";
import * as React from "react";

import { siteConfig } from "@/lib/site";
import { cn, keep } from "@/lib/utils";

type Crumb = { label: string; href?: string };

const tones = {
  paper: "bg-paper text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white on-dark",
  volt: "bg-volt text-white on-dark",
};

/** Opening of every inner page: heading and intro on the left, something to look at on the right. */
export function PageTop({
  title,
  intro,
  crumbs = [],
  tone = "paper",
  children,
  aside,
}: {
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  tone?: keyof typeof tones;
  /** Buttons and notes under the intro. */
  children?: React.ReactNode;
  /** The visual. Without one, the intro moves to the right-hand column. */
  aside?: React.ReactNode;
}) {
  const dark = tone === "ink" || tone === "volt";
  const quiet = tone === "ink" ? "text-body-dark" : tone === "volt" ? "text-white" : "text-body";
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
    <section className={cn("page-in overflow-clip pb-16 pt-[calc(var(--head)+2rem)] lg:pb-24 lg:pt-[calc(var(--head)+3.25rem)]", tones[tone])}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
      <div className="wrap">
        {crumbs.length > 1 ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className={cn("t-small flex flex-wrap gap-x-2.5", quiet)}>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex gap-x-2.5">
                  {i > 0 ? <span aria-hidden>/</span> : null}
                  {c.href ? (
                    <Link href={c.href} className={cn("underline-offset-4 hover:underline", dark ? "hover:text-white" : "hover:text-ink")}>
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
          <div className={aside ? "lg:col-span-6" : "lg:col-span-7"}>
            <h1 className="t-d2">
              <span className="line"><span className="block">{keep(title)}</span></span>
            </h1>
            {aside && intro ? <p className={cn("t-lead mt-6 max-w-[54ch]", quiet)}>{keep(intro)}</p> : null}
            {aside && children ? <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
          </div>
          {aside ? (
            <div className="min-w-0 lg:col-span-6">{aside}</div>
          ) : (
            <div className="lg:col-span-5">
              {intro ? <p className={cn("t-lead max-w-[54ch]", quiet)}>{keep(intro)}</p> : null}
              {children ? <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">{children}</div> : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
