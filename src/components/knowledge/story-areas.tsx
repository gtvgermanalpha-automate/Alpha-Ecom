import * as React from "react";
import Link from "next/link";

import { buttonLabels, categories, sectionCopy } from "@/lib/content";
import { Film } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * Our Story: the three areas one team covers, as one leaning band of film that crosses the page.
 * On a phone the pictures follow each other, each over its own words.
 */
export function StoryAreas() {
  const { title, description } = sectionCopy.services;
  return (
    <section className="areas on-dark">
      <div className="px-[var(--gut)] pb-[clamp(3rem,7vw,8rem)]">
        <h2 className="display-2 max-w-[20ch]" data-m="lines">
          <Voices text={title} />
        </h2>
        {description ? (
          <p className="lead mt-7 max-w-[32rem] text-ink-soft">
            <RichInline text={description} light />
          </p>
        ) : null}
      </div>
      <ul>
        {categories.map((c, i) => (
          <li
            key={c.key}
            className="area-row"
            style={{ "--i": i } as React.CSSProperties}
            data-tag={`${buttonLabels.exploreArea} ${c.name}`}
          >
            {c.heroVideo || c.heroPoster ? (
              <div className="area-pic" data-m="cut">
                <div className="slab">
                  <Film src={c.heroVideo || undefined} poster={c.heroPoster || undefined} fill sizes="(min-width: 64rem) 51vw, 100vw" />
                </div>
              </div>
            ) : null}
            <div className="area-words">
              <h3 className="area-name">
                <Link href={c.href} className="after:absolute after:inset-0">
                  {c.name}
                </Link>
              </h3>
              {c.description ? (
                <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-ink-soft">
                  <RichInline text={c.description} light links={false} />
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
