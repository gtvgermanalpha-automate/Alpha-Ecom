import Link from "next/link";
import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Icon } from "@/lib/icons";
import { RibbonArt } from "@/components/visuals/ribbon-art";

type Crumb = { label: string; href?: string };

/**
 * Banner at the top of inner pages: breadcrumbs, a large left-aligned title
 * and, on wide screens, the page image in a frame with a ribbon accent behind it.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  variant,
  image,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  variant?: string;
  /** Optional photo shown in the frame on the right. */
  image?: string;
}) {
  // A stable ribbon arrangement per page, so banners differ from page to page.
  const seed = [...(variant ?? title)].reduce((a, c) => a + c.charCodeAt(0), 0);

  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-light opacity-50" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-40 -z-10 size-[38rem] rounded-full bg-aster-700/40 blur-[110px]"
        aria-hidden
      />

      <Container className="grid items-center gap-x-12 gap-y-10 py-[clamp(3rem,2.2rem+3.5vw,5.5rem)] lg:grid-cols-12">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <Icon name="chevron-right" className="size-3.5 text-white/35" aria-hidden />
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {eyebrow ? (
            <Reveal direction="up">
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
            </Reveal>
          ) : null}

          <Reveal direction="up" delay={1}>
            <h1 className="display-2 mt-5 max-w-3xl text-white">{title}</h1>
          </Reveal>

          {description ? (
            <Reveal direction="up" delay={2}>
              <p className="lead mt-6 max-w-2xl text-white/70">{description}</p>
            </Reveal>
          ) : null}
        </div>

        {image ? (
          <Reveal direction="left" delay={1} className="hidden lg:col-span-5 lg:block">
            <div className="relative">
              <div className="absolute -bottom-5 -right-5 h-full w-full overflow-hidden rounded-xl" aria-hidden>
                <RibbonArt variant={seed} />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15">
                <Image
                  src={image}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 34rem, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-navy/15" aria-hidden />
              </div>
            </div>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
