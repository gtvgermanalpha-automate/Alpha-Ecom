import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { sectionCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { GrowthVisual } from "@/components/visuals/growth-visual";

/** Closing call to action: a navy panel with the growth illustration. */
export function CTA({
  title = sectionCopy.cta.title,
  description = sectionCopy.cta.description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-aster-50 py-[clamp(3rem,2rem+4vw,6rem)]">
      <Container>
        <Reveal>
          <div className="on-dark relative isolate grid items-center gap-8 overflow-hidden rounded-2xl bg-navy px-6 py-12 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-16">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-50" aria-hidden />
            <div
              className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[30rem] rounded-full bg-aster-700/40 blur-[100px]"
              aria-hidden
            />

            <div className="lg:col-span-7">
              <h2 className="display-2 text-white">{title}</h2>
              <p className="lead mt-5 max-w-xl text-white/70">{description}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="xl">
                  <Link href="/contact">
                    Get a Free Quote
                    <span className="arrow-badge bg-white/20">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                </Button>
                <Button asChild size="xl" variant="outline-white">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail className="size-4" aria-hidden /> Email Us
                  </a>
                </Button>
              </div>
            </div>

            <div className="hidden lg:col-span-5 lg:block">
              <GrowthVisual className="w-full" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
