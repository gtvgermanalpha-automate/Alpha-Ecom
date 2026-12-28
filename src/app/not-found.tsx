import type { Metadata } from "next";
import Link from "next/link";

import { categories, navLabels } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";
import { Voices } from "@/components/type/voices";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  const links = [
    ...categories.map((c) => ({ label: c.name, href: c.href })),
    { label: navLabels.caseStudies, href: "/portfolio" },
    { label: navLabels.blog, href: "/blog" },
  ];
  return (
    <SiteChrome>
      <section className="lost under-header on-dark">
        <div className="lost-film">
          <Film src={FILMS.browsing.src} poster={FILMS.browsing.poster} fill priority sizes="(min-width: 64rem) 57vw, 100vw" focus="45% 45%" />
        </div>
        <div className="lost-copy">
          <h1 className="display-1">
            <Voices text="We can't find that page" rise />
          </h1>
          <div className="lost-say settle max-lg:mt-6">
            <p className="lead text-ink-soft">
              The address may have changed, or the page may be gone. The home page, or one of these, should get you there.
            </p>
            <Button asChild variant="cyan" size="xl" className="mt-8">
              <Link href="/" data-magnet>
                Go to the home page
              </Link>
            </Button>
          </div>
          <ul className="lost-links max-lg:mt-12">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
