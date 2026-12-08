import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { Clip } from "@/components/shared/clip";
import { Icon } from "@/lib/icons";
import { StepsArt } from "@/components/visuals/steps-art";

type Crumb = { label: string; href?: string };

/**
 * Banner at the top of inner pages, in the reference's layout: a solid
 * brand-colour stage that runs on from the header, large stepped blocks rising
 * on the right, the title and one button on the left, and a media card in the
 * lower-right corner (a looping clip when the page has one, else its photo).
 */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  video,
  mediaCaption,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Kept for callers that pass it; the artwork no longer varies per page. */
  variant?: string;
  /** Photo for the media card (also the clip's poster). */
  image?: string;
  /** Optional looping clip for the media card. */
  video?: string;
  /** Short line shown on the media card. Defaults to the page title. */
  mediaCaption?: string;
}) {
  return (
    <section className="under-header on-dark relative isolate overflow-hidden bg-navy-600 text-white">
      {/* Stepped blocks */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full sm:w-[72%]" aria-hidden>
        <StepsArt />
      </div>
      {/* Keeps the copy clear of the artwork on narrow screens */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-navy-600 via-navy-600/80 to-transparent lg:hidden"
        aria-hidden
      />

      <Container className="flex min-h-[clamp(26rem,20rem+26vw,40rem)] flex-col pb-10 pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <Icon name="chevron-right" className="size-3.5 text-white/40" aria-hidden />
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

        <div className="grid flex-1 items-end gap-10 pt-12 lg:grid-cols-12 lg:pt-16">
          <div className="self-center lg:col-span-7">
            {eyebrow ? <p className="text-base font-medium text-white/85">{eyebrow}</p> : null}
            <h1 className="hero-title mt-3 max-w-[38rem] text-white">{title}</h1>
            {description ? (
              <p className="mt-5 max-w-[32rem] text-lg font-medium leading-[1.35] tracking-[-0.02em] text-white/85">
                {description}
              </p>
            ) : null}
            <Link
              href="/contact"
              className="group mt-9 inline-flex h-14 items-center gap-3 rounded-xl bg-white pl-5 pr-4 text-base font-medium text-navy transition-[background-color,transform] duration-200 ease-out hover:bg-luster-50 active:scale-[0.97]"
            >
              Get a Free Quote
              <span className="arrow-badge bg-habanero text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>

          {/* Media card */}
          {video || image ? (
            <div className="w-full max-w-[29rem] lg:col-span-5 lg:justify-self-end">
              {video ? (
                <Clip
                  src={video}
                  poster={image}
                  label={mediaCaption ?? title}
                  className="aspect-[2/1] w-full rounded-2xl ring-1 ring-white/15"
                  controlClassName="left-5 top-5 size-9"
                >
                  <div
                    className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent"
                    aria-hidden
                  />
                  <p className="absolute inset-x-5 bottom-5 max-w-[14rem] text-base font-medium leading-snug text-white">
                    {mediaCaption ?? title}
                  </p>
                </Clip>
              ) : image ? (
                <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl ring-1 ring-white/15">
                  <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 29rem, 100vw" className="object-cover" />
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
