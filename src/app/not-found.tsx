import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories, navLabels } from "@/lib/content";
import { SiteChrome } from "@/components/layout/site-chrome";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  const links = [
    ...categories.map((c) => ({ label: c.name, href: c.href })),
    { label: navLabels.caseStudies, href: "/portfolio" },
    { label: navLabels.blog, href: "/blog" },
  ];
  return (
    <SiteChrome>
      <section className="bg-background">
        <Container className="grid gap-12 py-[clamp(4rem,3rem+6vw,9rem)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="display-1">We can&apos;t find that page</h1>
            <p className="lead mt-5 max-w-lg text-ink-soft">
              The address may have changed, or the page may be gone. The home page, or one of these, should get you there.
            </p>
            <Button asChild size="xl" className="mt-9">
              <Link href="/">
                Go to the home page <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
          <ul className="border-t border-line lg:col-span-5">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  className="group flex min-h-14 items-center justify-between gap-4 text-lg font-medium text-ink transition-colors hover:text-accent-ink"
                >
                  {link.label}
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </SiteChrome>
  );
}
