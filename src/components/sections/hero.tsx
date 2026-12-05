import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { hero, marketplaces, platforms } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { HeroRotator } from "@/components/sections/hero-rotator";
import { EcosystemVisual } from "@/components/visuals/ecosystem-visual";

/**
 * Home hero: a full-bleed navy stage with an oversized left-aligned headline,
 * the ecosystem illustration on the right and a row of platform shortcuts
 * along the bottom edge.
 */
export function Hero() {
  // The headline reads "...Your <name> Store", so only selling platforms rotate.
  const rotating = (platforms.length ? platforms : marketplaces).map((m) => m.name);
  const shortcuts = (platforms.length ? platforms : marketplaces).slice(0, 6);

  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {/* Atmosphere: fine grid, one cool glow, one warm glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute -right-40 top-[-20%] -z-10 size-[46rem] rounded-full bg-aster-700/40 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-[-30%] -z-10 size-[34rem] rounded-full bg-habanero/10 blur-[120px]"
        aria-hidden
      />

      <Container className="grid items-center gap-x-10 gap-y-12 pb-12 pt-[clamp(3rem,2rem+5vw,6.5rem)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal direction="up">
            <span className="eyebrow eyebrow-light">{hero.badge}</span>
          </Reveal>

          <Reveal direction="up" delay={1}>
            <h1 className="hero-title mt-6 text-white">
              <span className="block">{hero.titleLead}</span>
              <span className="block">
                <HeroRotator words={rotating} /> <span className="block sm:inline">{hero.titleTail}</span>
              </span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={2}>
            <p className="lead mt-7 max-w-xl text-white/75">{hero.subtitle}</p>
          </Reveal>

          <Reveal direction="up" delay={3}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="xl">
                <Link href={hero.primaryCta.href}>
                  {hero.primaryCta.label}
                  <span className="arrow-badge bg-white/20">
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline-white">
                <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal direction="left" delay={2} className="lg:col-span-5">
          <EcosystemVisual className="mx-auto w-full max-w-[34rem] lg:max-w-none" />
        </Reveal>
      </Container>

      {/* Platform shortcuts */}
      <Container className="pb-[clamp(2.5rem,2rem+2vw,4rem)]">
        <nav aria-label="Platforms we manage">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/12 sm:grid-cols-3 xl:grid-cols-6">
            {shortcuts.map((m) => (
              <li key={m.slug} className="bg-navy">
                <Link
                  href={`/services/${m.slug}`}
                  className="group flex h-full items-center gap-3 px-4 py-4 transition-colors duration-200 hover:bg-white/[0.07] focus-visible:bg-white/[0.07]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-white p-1.5">
                    <Image src={m.logo} alt="" width={36} height={36} className="size-full object-contain" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{m.name}</span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-white/40 transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-habanero"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
