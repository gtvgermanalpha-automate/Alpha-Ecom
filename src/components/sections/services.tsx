import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { categories, sectionCopy, type Category, type CategoryKey } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { DEPTH } from "@/components/services/blueprint";
import { serviceMedia } from "@/components/services/media";
import { Print } from "@/components/services/parts";

/**
 * The Services page: one statement, then the two areas, each a world of its own.
 * Every area and every service has an anchor, so menus and the footer can link straight to it.
 */
export function ServicesGrid() {
  return (
    <>
      <Statement />
      {categories
        .filter((c) => c.services.length > 0)
        .map((area) => {
          const Area = AREAS[area.key];
          return <Area key={area.key} area={area} />;
        })}
    </>
  );
}

function Statement() {
  const { title, description } = sectionCopy.services;
  return (
    <section className="hub-says">
      <h2 data-m="ink">
        <Voices text={title} />
      </h2>
      {description ? (
        <p className="lead">
          <RichInline text={description} />
        </p>
      ) : null}
    </section>
  );
}

/**
 * Digital marketing: a magazine. The cover is a film that stays beside the page with real search
 * results laid over its edge as contact prints; the services are its cover lines.
 */
function MarketingArea({ area }: { area: Category }) {
  const shots = area.services.filter((s) => s.screenshot?.trim());
  const prints = shots.filter((s, i) => shots.findIndex((o) => o.screenshot === s.screenshot) === i).slice(0, 2);
  return (
    <section id={area.anchor} className="mk">
      <div className="mk-page">
        <h2 className="display-1" data-m="lines">
          <Voices text={area.name} />
        </h2>
        <p className="lead mt-7 max-w-[33rem] text-ink-soft">
          <RichInline text={area.description} />
        </p>
        <ul className="mk-lines">
          {area.services.map((s) => (
            <li key={s.slug} id={s.slug}>
              <Link href={`/services/${s.slug}`} className="mk-line">
                <h3>{s.name}</h3>
                <p>
                  <RichInline text={s.blurb} links={false} />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="mk-cover">
          <Film src={FILMS.campaign.src} poster={FILMS.campaign.poster} fill sizes="(min-width: 64rem) 42vw, 100vw" focus="42% 50%" />
          {prints.map((s) => (
            <Print key={s.slug} src={s.screenshot!.trim()} alt={s.screenshotAlt?.trim() || `${s.name} screenshot`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Website and software: the film stays in place while the services scroll over it, each one
 * stepping in or out like a line of it.
 */
function SoftwareArea({ area }: { area: Category }) {
  return (
    <section id={area.anchor} className="wb on-dark">
      <div className="wb-back">
        <div className="wb-screen">
          <Film src={FILMS.codeReview.src} poster={FILMS.codeReview.poster} fill />
        </div>
      </div>
      <div className="wb-head">
        <h2 className="display-1 max-w-[14ch]" data-m="lines">
          <Voices text={area.name} />
        </h2>
        <p className="lead mt-7 max-w-[32rem] text-white/85">
          <RichInline text={area.description} light />
        </p>
      </div>
      <ul className="wb-list">
        {area.services.map((s, i) => (
          <li key={s.slug} id={s.slug} style={{ "--d": DEPTH[i % DEPTH.length] } as React.CSSProperties}>
            <Link href={`/services/${s.slug}`} className="wb-row">
              <div>
                <h3>{s.name}</h3>
                <p>
                  <RichInline text={s.blurb} light links={false} />
                </p>
              </div>
              <div className="wb-cut" aria-hidden>
                <Image src={s.cardImage?.trim() || serviceMedia(s).poster} alt="" fill sizes="26rem" className="object-cover" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const AREAS: Record<CategoryKey, (props: { area: Category }) => React.ReactNode> = {
  marketing: MarketingArea,
  software: SoftwareArea,
};
