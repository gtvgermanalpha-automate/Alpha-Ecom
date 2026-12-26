import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import {
  Band,
  FilmOpening,
  HeadWithPicture,
  ItemText,
  ItemTitle,
  Outro,
  paragraphs,
  SideList,
  type LayoutProps,
} from "@/components/services/parts";
import { RichInline } from "@/components/shared/rich-text";

/*
  Digital Marketing pages are set like a printed magazine: names in the Caslon, a contents page,
  captions under a picture, and page numbers cropped by the edge.
*/

/** The full scope as a contents page: two columns that do not start level. */
export function ReportScope({ section, items, tone, flush, eyebrow, slug, media, again }: LayoutProps) {
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ul className={again ? "rp-covers" : "rp-contents"}>
        {items.map((item, i) => (
          <li key={i} className="relative">
            <h3 className="rp-name">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className={again ? undefined : "mt-3"} />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}

/** Large names across the page, what each one means on the right. */
export function ReportList(props: LayoutProps) {
  const { section, items, tone, flush, eyebrow, slug, media, again } = props;
  if (again) return <SideList {...props} />;
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ul className="rp-rows">
        {items.map((item, i) => (
          <li key={i} className="relative">
            <h3 className="sv-say">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}

/** A few reasons as captions: under a full-width film, or stepping down the page without one. */
export function ReportReasons({ section, items, tone, flush, eyebrow, slug, media, film }: LayoutProps) {
  const captions = (
    <ul className={cn("rp-captions", !film && "is-stepped")}>
      {items.map((item, i) => (
        <li key={i} className="relative" style={{ "--i": i } as React.CSSProperties}>
          <h3 className="display-3">
            <ItemTitle item={item} />
          </h3>
          <ItemText item={item} tone={tone} className="mt-3" />
        </li>
      ))}
    </ul>
  );
  if (!film) {
    return (
      <Band tone={tone} flush={flush}>
        <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
        {captions}
        <Outro section={section} tone={tone} slug={slug} />
      </Band>
    );
  }
  return (
    <section className="on-dark bg-petrol-900 pb-[clamp(4.5rem,8vw,8rem)] text-white">
      <FilmOpening section={section} media={media} eyebrow={eyebrow} />
      <Container size="wide">
        {paragraphs(section.intro).map((p, i) => (
          <p key={i} className="lead mt-4 max-w-[38rem] text-white/85 first:mt-0">
            <RichInline text={p} light />
          </p>
        ))}
        {captions}
        <Outro section={section} tone="navy" slug={slug} />
      </Container>
    </section>
  );
}

/** The process, numbered like pages: each numeral stands on the rule under it. */
export function ReportSteps({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ol className="rp-steps">
        {items.map((item, i) => (
          <li key={i} className="relative">
            <span className="rp-number" aria-hidden>
              {i + 1}
            </span>
            <div>
              <h3 className="display-3">
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} tone={tone} className="mt-3" />
            </div>
          </li>
        ))}
      </ol>
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}
