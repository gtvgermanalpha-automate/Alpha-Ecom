import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories, hero } from "@/lib/content";
import { RichInline } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";
import { Ecosystem } from "@/components/visuals/ecosystem/ecosystem";

/**
 * Home banner: the statement on the left and, larger than its half and running off the edge,
 * the three services as one connected system. The headline is plain static text, so it shows
 * with the first paint.
 */
export function Hero() {
  const { headline, intro, primaryCta, secondaryCta } = hero;
  return (
    <section className="hero under-header on-dark relative isolate overflow-clip bg-petrol-900 text-white">
      <div className="hero-ground" aria-hidden />

      <div className="hero-text mx-auto w-full max-w-[72.5rem] px-5 sm:px-6">
        <div className="hero-column">
          <h1 className="hero-title text-white">{headline}</h1>
          {intro?.trim() ? (
            <p className="lead mt-5 max-w-[31rem] text-white/85 lg:mt-7">
              <RichInline text={intro} light />
            </p>
          ) : null}
          <div className="mt-7 flex flex-wrap items-center gap-3 lg:mt-10">
            <Button asChild variant="cyan" size="xl">
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            {secondaryCta?.label ? (
              <Button asChild variant="outline-white" size="xl">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="hero-scene">
        <Ecosystem areas={categories} />
      </div>
    </section>
  );
}
