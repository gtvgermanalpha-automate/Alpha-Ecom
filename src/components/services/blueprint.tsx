import * as React from "react";

import { cn } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { Container } from "@/components/shared/container";
import {
  Band,
  HeadWithPicture,
  ItemText,
  ItemTitle,
  Outro,
  SideList,
  Statements,
  type LayoutProps,
} from "@/components/services/parts";

/*
  Website and software pages are set like code: lines step in and out along guides, and the
  process runs across a film as if it were cut into its stages.
*/

/** How far each line steps in, as nested code does. */
export const DEPTH = [0, 1, 2, 1];

/** The full scope as nested lines, each on its indent guide. */
export function BlueprintScope({ section, items, tone, flush, eyebrow, slug, media }: LayoutProps) {
  return (
    <Band tone={tone} flush={flush}>
      <HeadWithPicture section={section} eyebrow={eyebrow} tone={tone} media={media} />
      <ul className="bp-code">
        {items.map((item, i) => (
          <li key={i} className="relative" style={{ "--d": DEPTH[i % DEPTH.length] } as React.CSSProperties}>
            <h3 className="bp-name">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-3" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}

export const BlueprintList = SideList;
export const BlueprintReasons = Statements;

/** The process across a film: the logo's edge parts one stage from the next. */
export function BlueprintSteps({ section, items, tone, flush, eyebrow, slug, media, film }: LayoutProps) {
  return (
    <section
      className={cn(
        "bp-run",
        film ? "on-dark is-film bg-petrol-900 text-white" : tone === "mist" ? "bg-wash" : "bg-background",
        flush && "is-flush"
      )}
    >
      {film ? (
        <div className="bp-film">
          <Film src={media.second.src} poster={media.second.poster} fill />
        </div>
      ) : null}
      <Container size="wide" className="bp-run-words">
        <HeadWithPicture section={section} eyebrow={eyebrow} tone={film ? "navy" : tone} media={film ? undefined : media} />
        <div>
          <ol className="lean-cols bp-steps">
            {items.map((item, i) => (
              <li key={i}>
                <span className="bp-number" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="display-3">
                    <ItemTitle item={item} />
                  </h3>
                  <ItemText item={item} tone={film ? "navy" : tone} className="mt-3" />
                </div>
              </li>
            ))}
          </ol>
          <Outro section={section} tone={film ? "navy" : tone} slug={slug} />
        </div>
      </Container>
    </section>
  );
}
