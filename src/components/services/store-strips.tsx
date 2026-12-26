"use client";

import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";

export type StoreStrip = { slug: string; name: string; blurb: string; film: string; poster: string };

/**
 * One leaning strip of film per store, side by side across the window. Its name runs up the
 * slope; the strip that is pointed at or focused opens, and the name comes down level. On a
 * phone, a tablet or any screen without a mouse the stores stand under each other.
 */
export function StoreStrips({ stores }: { stores: StoreStrip[] }) {
  const [active, setActive] = React.useState(0);
  const [touch, setTouch] = React.useState(false);

  // Stacked, every film may run (the film store still limits how many do at once).
  React.useEffect(() => {
    const wide = window.matchMedia("(min-width: 72rem) and (hover: hover)");
    const update = () => setTouch(!wide.matches);
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  return (
    <ul className="strips">
      {stores.map((s, i) => (
        <li
          key={s.slug}
          id={s.slug}
          className="strip"
          data-on={i === active ? "" : undefined}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setActive(i);
          }}
          onFocus={() => setActive(i)}
        >
          <Link href={`/services/${s.slug}`} className="strip-link">
            <div className="strip-film">
              <Film src={s.film} poster={s.poster} fill sizes="(min-width: 72rem) 60vw, 100vw" hold={!touch && i !== active} />
            </div>
            <h3 className={cn("strip-name", s.name.length > 12 && "is-long")}>{s.name}</h3>
            <p className="strip-blurb">
              <RichInline text={s.blurb} links={false} />
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
