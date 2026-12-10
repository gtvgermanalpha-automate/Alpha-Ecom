import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { BackdropClip } from "@/components/shared/backdrop-clip";
import { Icon } from "@/lib/icons";
import { StepsArt } from "@/components/visuals/steps-art";

type Crumb = { label: string; href?: string };

/**
 * Banner at the top of inner pages. The page's clip fills the whole banner as
 * its background (its photo when the page has no clip), with the title and one
 * button over it on the left. A page with neither gets the solid brand-colour
 * stage with the stepped blocks.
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
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  /** Kept for callers that pass it; the artwork no longer varies per page. */
  variant?: string;
  /** Background photo (also the still frame shown before the clip plays). */
  image?: string;
  /** Looping background clip. */
  video?: string;
  /** The clip's own first frame, shown until it plays. Defaults to the photo. */
  poster?: string;
  /** What the clip shows, for screen readers. Defaults to the page title. */
  mediaCaption?: string;
}) {
  const hasMedia = Boolean(video || image);
  return (
    <section className="under-header on-dark relative isolate overflow-hidden border-b border-navy/10 bg-navy-600 text-white">
      {video ? (
        <BackdropClip src={video} poster={poster ?? image} label={mediaCaption ?? title} />
      ) : image ? (
        <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      ) : (
        <>
          {/* Stepped blocks */}
          <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full sm:w-[72%]" aria-hidden>
            <StepsArt />
          </div>
          {/* Keeps the copy clear of the artwork on narrow screens */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-navy-600 via-navy-600/80 to-transparent lg:hidden"
            aria-hidden
          />
        </>
      )}
      {hasMedia ? (
        // The same neutral shade as the home hero: darkest behind the copy on the left,
        // clear on the right, plus a soft foot. No colour wash over the footage.
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(11,11,46,0.66) 0%, rgba(11,11,46,0.3) 50%, rgba(11,11,46,0) 78%), linear-gradient(0deg, rgba(11,11,46,0.55) 0%, rgba(11,11,46,0) 50%)",
          }}
          aria-hidden
        />
      ) : null}

      <Container size="wide" className="flex min-h-[clamp(26rem,20rem+26vw,40rem)] flex-col pb-12 pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/75">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <Icon name="chevron-right" className="size-3.5 text-white/50" aria-hidden />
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

        <div className={hasMedia ? "hero-copy flex flex-1 flex-col justify-center pt-12 lg:pt-16" : "flex flex-1 flex-col justify-center pt-12 lg:pt-16"}>
          {eyebrow ? <p className="text-base font-medium text-white/90">{eyebrow}</p> : null}
          <h1 className="hero-title mt-3 max-w-[38rem] text-white">{title}</h1>
          {description ? (
            <p className="mt-5 max-w-[32rem] text-lg font-medium leading-[1.35] tracking-[-0.02em] text-white/90">
              {description}
            </p>
          ) : null}
          <div>
            <Link
              href="/contact"
              className="group mt-9 inline-flex h-14 items-center gap-3 key-light rounded-xl bg-white pl-5 pr-4 text-base font-medium text-navy transition-[background-color,transform] duration-200 ease-out [text-shadow:none] hover:bg-luster-50 active:scale-[0.97]"
            >
              Get a Free Quote
              <span className="arrow-badge bg-habanero text-white">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
