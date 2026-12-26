import * as React from "react";
import Image from "next/image";

import {
  Band,
  BreakFilm,
  Head,
  HeadWithPicture,
  ItemText,
  ItemTitle,
  Outro,
  Picture,
  SideList,
  Statements,
  type LayoutProps,
} from "@/components/services/parts";

/*
  E-commerce pages are set like a shop: a window that stays in view while the range passes,
  names on their shelf edge, and a picture cut open along the logo's lean.
*/

/** The full scope beside the store's window, which stays in view. */
export function ShelfScope({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  const src = section.image?.trim();
  return (
    <Band tone={tone} flush={flush}>
      <Head section={section} eyebrow={eyebrow} tone={tone} />
      <div className="sh-scope">
        <div className="sh-window">
          {src ? (
            <Picture src={src} alt={section.imageAlt?.trim() ?? ""} back={media.photo} />
          ) : (
            <div className="slab-r relative" style={{ "--ar": 1.1 } as React.CSSProperties}>
              <Image src={media.photo} alt="" fill sizes="(min-width: 64rem) 40vw, 100vw" className="object-cover" />
            </div>
          )}
        </div>
        <div>
          <ul className="sv-side">
            {items.map((item, i) => (
              <li key={i} className="relative">
                <h3 className="display-3">
                  <ItemTitle item={item} />
                </h3>
                <ItemText item={item} tone={tone} className="mt-2.5" />
              </li>
            ))}
          </ul>
          <Outro section={section} tone={tone} slug={slug} className="mt-10" />
        </div>
      </div>
    </Band>
  );
}

/** Large names, each standing on a shelf edge in the store's own colour. */
export function ShelfList(props: LayoutProps) {
  const { section, items, tone, flush, eyebrow, slug, media, accent, again } = props;
  if (again) return <SideList {...props} />;
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ul className="sh-shelf" style={accent?.trim() ? ({ "--shelf": accent } as React.CSSProperties) : undefined}>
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

/** The film is cut along the logo's edge and the reasons walk down that edge. */
export function ShelfReasons(props: LayoutProps) {
  const { section, items, eyebrow, slug, media, film } = props;
  if (!film) return <Statements {...props} />;
  return (
    <section className="sh-why on-dark">
      <div className="sh-why-film">
        <BreakFilm section={section} media={media} focus="40% 50%" />
      </div>
      <div className="sh-why-edge" aria-hidden>
        <i />
      </div>
      <div className="sh-why-words">
        <Head section={section} eyebrow={eyebrow} tone="navy" compact className="sh-why-head" />
        <ul>
          {items.map((item, i) => (
            <li key={i} className="relative" style={{ "--i": i } as React.CSSProperties}>
              <h3 className="display-3">
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} tone="navy" className="mt-2.5" />
            </li>
          ))}
        </ul>
        <div className="sh-why-end" style={{ "--i": items.length } as React.CSSProperties}>
          <Outro section={section} tone="navy" slug={slug} />
        </div>
      </div>
    </section>
  );
}

/** The process read downward beside its heading, each stage under a tall numeral. */
export function ShelfSteps({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  const src = section.image?.trim();
  return (
    <Band tone={tone} flush={flush}>
      <div className="grid gap-x-[6vw] gap-y-10 lg:grid-cols-12">
        <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          {src ? <Picture src={src} alt={section.imageAlt?.trim() ?? ""} back={media.photo} className="mt-10" /> : null}
        </Head>
        <div className="lg:col-span-7">
          <ol className="sh-steps">
            {items.map((item, i) => (
              <li key={i} className="relative">
                <span className="sh-number" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="display-3">
                    <ItemTitle item={item} />
                  </h3>
                  <ItemText item={item} tone={tone} className="mt-2.5" />
                </div>
              </li>
            ))}
          </ol>
          <Outro section={section} tone={tone} slug={slug} className="mt-10" />
        </div>
      </div>
    </Band>
  );
}
