import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { contactHref, type ServiceItem, type ServiceSection } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { Button } from "@/components/ui/button";
import type { ServiceMedia } from "@/components/services/media";

export type Tone = "white" | "mist" | "navy";

/** What every section layout receives. */
export type LayoutProps = {
  section: ServiceSection;
  /** The section's points, without empty entries. */
  items: ServiceItem[];
  tone: Tone;
  /** The section above has the same ground, so the gap between them is not doubled. */
  flush?: boolean;
  eyebrow?: string;
  /** The service's slug, for enquiry links. */
  slug: string;
  /** The store's own colour, used only as a rule. */
  accent?: string;
  media: ServiceMedia;
  /** This section carries the page's film break. */
  film?: boolean;
  /** The page already has a section of this kind, so this one is set differently. */
  again?: boolean;
};

const GROUND: Record<Tone, string> = {
  white: "bg-background",
  mist: "bg-wash",
  navy: "on-dark bg-petrol-900 text-white",
};

/** A section's ground and gaps. */
export function Band({
  tone = "white",
  flush,
  id,
  className,
  children,
}: {
  tone?: Tone;
  flush?: boolean;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative py-[var(--sec)]", flush && "pt-0", GROUND[tone], className)}>
      <Container size="wide">{children}</Container>
    </section>
  );
}

/** Paragraphs from a text field: each non-empty line is one paragraph. */
export const paragraphs = (text?: string): string[] =>
  (text ?? "")
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

/** Heading and intro of a section. */
export function Head({
  section,
  eyebrow,
  tone,
  compact = false,
  className,
  children,
}: Pick<LayoutProps, "section" | "eyebrow" | "tone"> & {
  /** For a heading in a narrow column. */
  compact?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={className}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 className={cn("display-2 max-w-[20ch]", compact && "is-compact")} data-m="lines">
        <Voices text={section.title} />
      </h2>
      {paragraphs(section.intro).map((p, i) => (
        <p key={i} className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink-soft [&+p]:mt-4">
          <RichInline text={p} light={tone === "navy"} />
        </p>
      ))}
      {children}
    </div>
  );
}

/** Closing lines and the optional button of a section. */
export function Outro({ section, tone, slug, className }: Pick<LayoutProps, "section" | "tone" | "slug"> & { className?: string }) {
  const lines = paragraphs(section.outro);
  const label = section.ctaLabel?.trim();
  if (!lines.length && !label) return null;
  const href = section.ctaHref?.trim();
  return (
    <div className={cn("mt-14 max-w-[38rem] space-y-4", className)}>
      {lines.map((p, i) => (
        <p key={i} className="text-lg leading-relaxed text-ink-soft">
          <RichInline text={p} light={tone === "navy"} />
        </p>
      ))}
      {label ? (
        <Button asChild size="xl" variant={tone === "navy" ? "cyan" : "default"} className="mt-3 h-auto min-h-[3.75rem] max-w-full whitespace-normal py-3">
          <Link href={!href || href === "/contact" ? contactHref(slug) : href}>{label}</Link>
        </Button>
      ) : null}
    </div>
  );
}

/** A point's title. With a link set, the whole point (its nearest `relative` parent) is clickable. */
export function ItemTitle({ item }: { item: ServiceItem }) {
  const href = item.href?.trim();
  if (!href) return <>{item.title}</>;
  return (
    <Link
      href={href}
      className="underline decoration-line-strong decoration-1 underline-offset-[0.18em] transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent-ink hover:decoration-accent-ink"
    >
      {item.title}
    </Link>
  );
}

/** A point's text. Its own links sit above the title's link, which covers the whole point. */
export function ItemText({ item, tone, className }: { item: ServiceItem; tone: Tone; className?: string }) {
  const lines = paragraphs(item.text);
  if (!lines.length) return null;
  return (
    <div className={cn("max-w-[34rem] space-y-3 text-[1.125rem] leading-relaxed text-ink-soft [&_a]:relative [&_a]:z-10", className)}>
      {lines.map((p, i) => (
        <p key={i}>
          <RichInline text={p} light={tone === "navy"} />
        </p>
      ))}
    </div>
  );
}

/** Our stock photos and film stills may be shown large; screenshots and uploads are small and keep their size. */
export const isPhoto = (src?: string) =>
  Boolean(
    src?.startsWith("/videos/film/") || (src?.startsWith("/images/") && !src.startsWith("/images/screenshots/"))
  );

/** A screenshot at its own ratio, never wider than it can bear. */
export function Print({ src, alt, className, priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("sv-print", className)}>
      <Image src={src} alt={alt} fill sizes="(min-width: 48rem) 40rem, 90vw" priority={priority} fetchPriority={priority ? "high" : undefined} />
    </div>
  );
}

/** A photo standing by itself, or a screenshot lying over the corner of one. */
export function Picture({ src, alt, back, className }: { src: string; alt: string; back?: string; className?: string }) {
  if (isPhoto(src)) {
    return (
      <div className={cn("overflow-hidden", className)} data-m="cut">
        <div className="slab-l relative" style={{ "--ar": 1.5 } as React.CSSProperties}>
          <Image src={src} alt={alt} fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    );
  }
  if (!back) return <Print src={src} alt={alt} className={className} />;
  return (
    <div className={cn("sv-lay", className)}>
      <div className="sv-lay-back">
        <Image src={back} alt="" fill sizes="(min-width: 64rem) 38vw, 80vw" className="object-cover" />
      </div>
      <Print src={src} alt={alt} />
    </div>
  );
}

/** Heading on the left; when the section has a picture it stands on the right. */
export function HeadWithPicture({ media, ...props }: Pick<LayoutProps, "section" | "eyebrow" | "tone"> & { media?: ServiceMedia }) {
  const src = props.section.image?.trim();
  if (!src) return <Head {...props} />;
  return (
    <div className="grid items-end gap-x-[5vw] gap-y-12 lg:grid-cols-2">
      <Head {...props} />
      <Picture src={src} alt={props.section.imageAlt?.trim() ?? ""} back={media?.photo} />
    </div>
  );
}

/** The film of a section's break: a photo chosen for the section itself comes first. */
export function BreakFilm({ section, media, focus }: Pick<LayoutProps, "section" | "media"> & { focus?: string }) {
  const own = section.image?.trim();
  return own ? (
    <Film poster={own} label={section.imageAlt?.trim() || undefined} fill focus={focus} />
  ) : (
    <Film src={media.second.src} poster={media.second.poster} fill focus={focus} />
  );
}

/** A film across the whole window with the section's title at its foot. */
export function FilmOpening({ section, media, eyebrow }: Pick<LayoutProps, "section" | "media" | "eyebrow">) {
  return (
    <div className="sv-break">
      <div className="sv-break-film">
        <BreakFilm section={section} media={media} />
      </div>
      <div className="sv-break-words">
        {eyebrow ? <p className="eyebrow eyebrow-light mb-4">{eyebrow}</p> : null}
        <h2 className={cn(section.title.trim().length > 52 ? "display-2" : "display-1", "max-w-[17ch]")} data-m="lines">
          <Voices text={section.title} />
        </h2>
      </div>
    </div>
  );
}

/** The heading stays in view on the left while ruled points pass on the right. */
export function SideList({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  const src = section.image?.trim();
  return (
    <Band tone={tone} flush={flush}>
      <div className="grid gap-x-[6vw] gap-y-12 lg:grid-cols-12">
        <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          {src ? <Picture src={src} alt={section.imageAlt?.trim() ?? ""} back={media.photo} className="mt-10" /> : null}
        </Head>
        <div className="lg:col-span-7">
          <ul className="sv-side">
            {items.map((item, i) => (
              <li key={i} className="relative">
                <h3 className="display-3">
                  <ItemTitle item={item} />
                </h3>
                <ItemText item={item} tone={tone} className="mt-3" />
              </li>
            ))}
          </ul>
          <Outro section={section} tone={tone} slug={slug} className="mt-10" />
        </div>
      </div>
    </Band>
  );
}

/** Each point as a line of its own across the page, every second one set in from the left. */
export function Statements({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ul className="sv-says">
        {items.map((item, i) => (
          <li key={i} className="relative">
            <h3 className="sv-say">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-4" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}
