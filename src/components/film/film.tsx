import { getImageProps } from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

/** Pictures from Alpha's own studio, made for this site. "tall" ones were also shot upright for phones. */
const TALL = new Set(["gates", "shopfront", "market", "hero-gates", "hero-store", "hero-market", "hero-line", "hero-climb"]);
export type FilmName =
  | "gates" | "ride" | "over" | "shopfront" | "market" | "climb" | "racks"
  | "hero-gates" | "hero-store" | "hero-market" | "hero-line" | "hero-climb";

/** The picture itself, upright on phones where there is one. `name` can also be an uploaded picture ("/uploads/…"). */
function Still({ name, priority, sizes, now }: { name: string; priority?: boolean; sizes: string; now?: boolean }) {
  const common = { alt: "", fill: true, sizes, priority, fetchPriority: priority ? ("high" as const) : undefined, quality: 78, ...(now && !priority ? { loading: "eager" as const } : {}) };
  const { props: wide } = getImageProps({ ...common, src: name.startsWith("/") ? name : `/films/${name}.jpg` });
  if (!TALL.has(name)) return <img {...wide} alt="" />; // eslint-disable-line @next/next/no-img-element
  const { props: tall } = getImageProps({ ...common, src: `/films/${name}-tall.jpg` });
  return (
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet={tall.srcSet} sizes={sizes} />
      <img {...wide} alt="" />
    </picture>
  );
}

/** A studio picture that fills its frame. */
export function Film({ name, className, fill, priority, now, sizes = "100vw", focus, label }: {
  name: FilmName | `/${string}`;
  className?: string;
  /** Fill the nearest positioned parent. */
  fill?: boolean;
  /** First screen only: ahead of everything else. */
  priority?: boolean;
  /** Load as soon as it is on the page, in view or not. */
  now?: boolean;
  sizes?: string;
  /** Which part stays in view when cropped, e.g. "30% 50%". */
  focus?: string;
  /** What it shows, for screen readers. Leave out when it is only atmosphere. */
  label?: string;
}) {
  return (
    <div
      className={cn("film", fill && "film-fill", className)}
      style={focus ? ({ "--focus": focus } as React.CSSProperties) : undefined}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <Still name={name} priority={priority} sizes={sizes} now={now} />
    </div>
  );
}
