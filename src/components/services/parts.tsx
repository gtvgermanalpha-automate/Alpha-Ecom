import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { contactHref, type ServiceItem, type ServiceSection } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { serviceIconFor } from "@/lib/service-icons";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";

export type Tone = "white" | "luster" | "mist" | "navy";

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
  /** The service's own colour, used only as a thin rule. */
  accent?: string;
};

export const flushClass = (flush?: boolean) => (flush ? "pt-0" : undefined);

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
      <Reveal>
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 className={cn("display-2 max-w-[46rem]", compact && "is-compact")}>{section.title.trim()}</h2>
        {paragraphs(section.intro).map((p, i) => (
          <p key={i} className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            <RichInline text={p} light={tone === "navy"} />
          </p>
        ))}
      </Reveal>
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
    <div className={cn("mt-10 max-w-2xl space-y-4", className)}>
      {lines.map((p, i) => (
        <p key={i} className="text-lg leading-relaxed text-ink-soft">
          <RichInline text={p} light={tone === "navy"} />
        </p>
      ))}
      {label ? (
        <Button asChild size="lg" variant={tone === "navy" ? "cyan" : "default"} className="h-auto min-h-12 max-w-full whitespace-normal py-2.5">
          <Link href={!href || href === "/contact" ? contactHref(slug) : href}>{label}</Link>
        </Button>
      ) : null}
    </div>
  );
}

/** Icon for a point: chosen in the CMS, or guessed from its title. */
export function ItemIcon({ item, className }: { item: ServiceItem; className?: string }) {
  return (
    <Icon
      name={serviceIconFor(item.title ?? "", item.icon)}
      className={cn("size-6 shrink-0 text-accent-ink", className)}
      strokeWidth={1.75}
      aria-hidden
    />
  );
}

/** A point's title. With a link set, the whole point (its nearest `relative` parent) is clickable. */
export function ItemTitle({ item }: { item: ServiceItem }) {
  const href = item.href?.trim();
  if (!href) return <>{item.title}</>;
  return (
    <Link
      href={href}
      className="underline decoration-line-strong decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-accent-ink hover:decoration-accent-ink"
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
    <div className={cn("space-y-3 leading-relaxed text-ink-soft [&_a]:relative [&_a]:z-10", className)}>
      {lines.map((p, i) => (
        <p key={i}>
          <RichInline text={p} light={tone === "navy"} />
        </p>
      ))}
    </div>
  );
}

/** Our own stock photos stand in a plain frame; screenshots and uploads get a browser bar. */
const isPhoto = (src: string) => src.startsWith("/images/") && !src.startsWith("/images/screenshots/");

/** A screenshot in a browser-style window, or a photo in a plain frame. The picture fills it. */
export function ScreenshotFrame({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 36rem, 100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const photo = isPhoto(src);
  return (
    <div className={cn("on-light overflow-hidden rounded-2xl border border-line bg-white", className)}>
      {photo ? null : (
        <div className="flex h-8 items-center gap-1.5 border-b border-line px-4" aria-hidden>
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
      )}
      <div className={cn("relative", photo ? "aspect-[3/2]" : "aspect-[798/460]")}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", !photo && "object-top")} />
      </div>
    </div>
  );
}

/** The picture chosen for a section, if any. */
export function SectionShot({ section, sizes, className }: { section: ServiceSection; sizes?: string; className?: string }) {
  const src = section.image?.trim();
  if (!src) return null;
  return <ScreenshotFrame src={src} alt={section.imageAlt?.trim() ?? ""} sizes={sizes} className={className} />;
}

/** Heading on the left; when the section has a picture it stands on the right. */
export function HeadWithShot(props: Pick<LayoutProps, "section" | "eyebrow" | "tone">) {
  if (!props.section.image?.trim()) return <Head {...props} />;
  return (
    <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
      <Head {...props} className="lg:col-span-6" />
      <SectionShot section={props.section} className="lg:col-span-6" />
    </div>
  );
}

/** Columns for a short row of points, so three, two or one also fill the width. */
export const columnsFor = (n: number) =>
  n >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : n === 2 ? "sm:grid-cols-2" : "";
