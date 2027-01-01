"use client";

import { getImageProps } from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";
import { direct, register } from "@/components/film/store";

/**
 * The studio films, made for this site (see /studio in the repository for the scenes).
 * Each has a full HD and a light version. "tall" ones were also shot upright for phones.
 */
const TALL = new Set(["gates", "gates-day", "shopfront", "market"]);
export type FilmName = "gates" | "gates-day" | "ride" | "over" | "shopfront" | "market" | "climb" | "racks" | "line";

/** The lightest file that suits the frame. */
function pick(name: FilmName, box: HTMLElement) {
  const { offsetWidth: w, offsetHeight: h } = box;
  if (TALL.has(name) && matchMedia("(max-aspect-ratio: 4/5)").matches) return `/films/${name}-tall.mp4`;
  // Width the picture is really drawn at, since it is cropped to fill.
  const drawn = Math.max(w, h * (16 / 9)) * Math.min(devicePixelRatio || 1, 2);
  return `/films/${name}${drawn <= 1500 || innerWidth < 768 ? "-sm" : ""}.mp4`;
}

/** The still that stands in for a film, upright on phones where there is one. */
function Still({ name, priority, sizes }: { name: FilmName; priority?: boolean; sizes: string }) {
  const common = { alt: "", fill: true, sizes, priority, fetchPriority: priority ? ("high" as const) : undefined, quality: 78 };
  const { props: wide } = getImageProps({ ...common, src: `/films/${name}.jpg` });
  if (!TALL.has(name)) return <img {...wide} alt="" />; // eslint-disable-line @next/next/no-img-element
  const { props: tall } = getImageProps({ ...common, src: `/films/${name}-tall.jpg` });
  return (
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet={tall.srcSet} sizes={sizes} />
      <img {...wide} alt="" />
    </picture>
  );
}

/**
 * A silent looping film that fills its frame. The still is all that loads until the frame is on
 * screen; the film fades in once it is playing. One switch in the corner stops them all, and
 * visitors who prefer less motion or save data keep the stills.
 */
export function Film({ name, className, fill, priority, sizes = "100vw", focus, label, loop = true, ref }: {
  name: FilmName;
  className?: string;
  /** Fill the nearest positioned parent. */
  fill?: boolean;
  /** Load the still at once (first screen only). */
  priority?: boolean;
  sizes?: string;
  /** Which part stays in view when cropped, e.g. "30% 50%". */
  focus?: string;
  /** What it shows, for screen readers. Leave out when it is only atmosphere. */
  label?: string;
  loop?: boolean;
  ref?: React.Ref<HTMLVideoElement>;
}) {
  const box = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  React.useImperativeHandle(ref, () => video.current!, []);

  React.useEffect(() => {
    const el = video.current;
    const frame = box.current;
    if (!el || !frame) return;
    const entry = {
      el,
      ratio: 0,
      hold: false,
      start: () => {
        if (!el.getAttribute("src")) el.src = pick(name, frame);
        if (el.paused) el.play().catch(() => {});
      },
      stop: () => {
        if (!el.paused) el.pause();
      },
    };
    const off = register(entry);
    const watcher = new IntersectionObserver(
      ([hit]) => {
        entry.ratio = hit.isIntersecting ? (hit.intersectionRect.width * hit.intersectionRect.height) / (innerWidth * innerHeight) + 0.001 : 0;
        direct();
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );
    // Never before the page itself has loaded, so films do not compete with text.
    // Then at the first quiet moment: the still is the film's first frame, so nobody waits.
    let quiet = 0;
    const watch = () => {
      quiet = window.setTimeout(() => watcher.observe(frame), innerWidth < 768 ? 900 : 250);
    };
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.removeEventListener("load", watch);
      clearTimeout(quiet);
      watcher.disconnect();
      off();
      el.removeAttribute("src");
      el.load();
    };
  }, [name]);

  return (
    <div
      ref={box}
      className={cn("film", fill && "film-fill", className)}
      style={focus ? ({ "--focus": focus } as React.CSSProperties) : undefined}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <Still name={name} priority={priority} sizes={sizes} />
      <video ref={video} muted loop={loop} playsInline preload="none" disablePictureInPicture tabIndex={-1} onPlaying={() => box.current?.setAttribute("data-rolling", "")} />
    </div>
  );
}
