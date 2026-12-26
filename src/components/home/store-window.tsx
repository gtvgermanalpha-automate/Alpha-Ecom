"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { Film } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";

export type Store = { name: string; href: string; blurb: string; film: string; poster: string };

/**
 * Store names set very large. On a wide screen a leaning window beside them shows the store that
 * is pointed at, focused, or level with the middle of the screen; on a phone each name carries
 * its own strip of picture.
 */
export function StoreWindow({ stores }: { stores: Store[] }) {
  const [active, setActive] = React.useState(0);
  const [seen, setSeen] = React.useState<Set<number>>(() => new Set([0]));
  const rows = React.useRef<(HTMLLIElement | null)[]>([]);
  const pointing = React.useRef(false);

  const choose = React.useCallback((i: number) => {
    setActive(i);
    setSeen((s) => (s.has(i) ? s : new Set(s).add(i)));
  }, []);

  React.useEffect(() => {
    // A band one row high at the middle of the window picks the name while nobody is pointing.
    const watcher = new IntersectionObserver(
      (hits) => {
        if (pointing.current) return;
        const hit = hits.find((h) => h.isIntersecting);
        if (hit) choose(rows.current.indexOf(hit.target as HTMLLIElement));
      },
      { rootMargin: "-49% 0px -50% 0px" }
    );
    rows.current.forEach((row) => row && watcher.observe(row));
    return () => watcher.disconnect();
  }, [choose]);

  return (
    <div className="stores">
      <ul
        onPointerLeave={() => {
          pointing.current = false;
        }}
      >
        {stores.map((s, i) => (
          <li
            key={s.href}
            ref={(node) => {
              rows.current[i] = node;
            }}
            data-on={i === active ? "" : undefined}
            className="store"
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              pointing.current = true;
              choose(i);
            }}
            onFocus={() => choose(i)}
          >
            <Link href={s.href} className="store-link">
              <span className="store-name">{s.name}</span>
              <span className="store-strip" aria-hidden>
                <Image src={s.poster} alt="" fill sizes="50vw" />
              </span>
              <span className="store-blurb">
                <RichInline text={s.blurb} links={false} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="store-window" aria-hidden>
        <div className="store-frame">
          {stores.map((s, i) => (
            <div key={s.href} className="store-pane" data-on={i === active ? "" : undefined} data-past={i < active ? "" : undefined}>
              {seen.has(i) ? <Film src={s.film} poster={s.poster} fill sizes="40vw" hold={i !== active} /> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
