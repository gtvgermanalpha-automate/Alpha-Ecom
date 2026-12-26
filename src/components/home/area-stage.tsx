"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CategoryKey } from "@/lib/content";
import { BackdropClip } from "@/components/shared/backdrop-clip";
import { RichInline } from "@/components/shared/rich-text";
import { AreaScene } from "@/components/home/area-scenes";

export type StageArea = {
  key: CategoryKey;
  name: string;
  title: string;
  text: string;
  href: string;
  video: string;
  poster: string;
  services: { slug: string; name: string }[];
  logos: { name: string; logo: string }[];
};

/**
 * The three service areas on one line. Choosing one opens its services and puts its scene on
 * the stage beside the list; on a phone the scene opens inside the area instead.
 */
export function AreaStage({ areas, exploreLabel }: { areas: StageArea[]; exploreLabel: string }) {
  const [active, setActive] = React.useState(0);
  const base = React.useId();

  return (
    <ol className="areas relative lg:min-h-[41rem]">
      {areas.map((area, i) => {
        const on = i === active;
        const panel = `${base}-${area.key}`;
        return (
          <li key={area.key} className={cn("areas-item relative pl-9 lg:w-[39%] lg:pl-11", on && "is-on")}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={panel}
                onClick={() => setActive(i)}
                className={cn(
                  "display-3 flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-200",
                  on ? "text-ink" : "text-ink-soft hover:text-ink"
                )}
              >
                {area.name}
              </button>
            </h3>

            <div id={panel} inert={!on} className="areas-panel grid">
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[26rem] leading-relaxed text-ink-soft">
                  <RichInline text={area.text} />
                </p>
                <ul className="mt-5 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
                  {area.services.map((s) => (
                    <li key={s.slug} className="border-t border-line">
                      <Link
                        href={`/services/${s.slug}`}
                        className="group/s flex min-h-11 items-center justify-between gap-3 py-2 font-medium text-ink transition-colors hover:text-accent-ink"
                      >
                        {s.name}
                        <ArrowRight
                          className="size-4 shrink-0 -translate-x-1 opacity-0 transition-[opacity,translate] duration-200 group-hover/s:translate-x-0 group-hover/s:opacity-100 group-focus-visible/s:translate-x-0 group-focus-visible/s:opacity-100"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={area.href}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 pb-6 font-semibold text-accent-ink underline decoration-accent-ink/40 underline-offset-4 hover:decoration-accent-ink"
                >
                  {exploreLabel} {area.name}
                </Link>
              </div>

              {/* The stage: beside the list on a desktop, under the area's own text on a phone. */}
              <div className="areas-scene min-h-0 overflow-hidden max-lg:-ml-9 lg:absolute">
                <div className="frame relative isolate flex h-[27rem] flex-col justify-between overflow-hidden rounded-2xl bg-petrol-800 p-5 max-lg:mb-7 sm:h-[30rem] sm:p-8 lg:h-full lg:rounded-3xl lg:p-10">
                  <Image
                    src={area.poster}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 680px, 100vw"
                    className="-z-20 object-cover"
                  />
                  {on ? <BackdropClip src={area.video} label={area.name} /> : null}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,29,39,0.82)_0%,rgba(4,29,39,0.35)_55%,rgba(4,29,39,0.55)_100%)]"
                  />
                  <p className="max-w-[26rem] whitespace-pre-line text-balance text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[2rem]">
                    {area.title}
                  </p>
                  <div aria-hidden className="pr-12 sm:pr-0">
                    <AreaScene area={area.key} logos={area.logos} />
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
