"use client";

import "@/styles/company.css";

import * as React from "react";

import { cn, keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";
import { direct } from "@/components/film/store";

const reel: { film: FilmName; focus?: string }[] = [{ film: "market" }, { film: "ride", focus: "58% 50%" }, { film: "climb" }];
const pick = (i: number) => reel[i % reel.length];

/** The company's story: the film beside the text changes through the round letter as each part is reached. */
export function AboutStory({ paragraphs }: { paragraphs: string[] }) {
  const [[now, before], setNow] = React.useState<[number, number]>([0, -1]);
  const list = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const watcher = new IntersectionObserver(
      (hits) => hits.forEach((h) => {
        const i = items.indexOf(h.target);
        if (h.isIntersecting) setNow((s) => (s[0] === i ? s : [i, s[0]]));
      }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((el) => watcher.observe(el));
    return () => watcher.disconnect();
  }, []);

  // Only the film that shows is allowed to run.
  React.useEffect(direct, [now]);

  return (
    <div className="wrap grid gap-x-16 lg:grid-cols-12 xl:gap-x-24">
      <div className="hidden lg:col-span-7 lg:block" aria-hidden>
        <div className="hold frame bg-ink">
          {paragraphs.map((p, i) => (
            <div key={p} className="story-film" data-idle={i === now ? undefined : ""} data-state={i === now ? (before < 0 ? "first" : "on") : i === before ? "under" : undefined}>
              <Film name={pick(i).film} focus={pick(i).focus} fill sizes="58vw" />
            </div>
          ))}
        </div>
      </div>
      <div ref={list} className="space-y-14 lg:col-span-5 lg:space-y-0">
        {paragraphs.map((p, i) => (
          <div key={p} className="story-text" data-on={i === now}>
            <div>
              <Film name={pick(i).film} focus={pick(i).focus} className={cn("frame mb-7 aspect-[4/3] lg:hidden")} />
              <p className="t-h3 !leading-[1.36]">{keep(p)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
