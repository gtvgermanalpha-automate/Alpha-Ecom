"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import variants from "@/lib/film-variants.json";
import { direct, register } from "@/components/film/store";

const files = variants as Record<string, { sm?: boolean; webm?: boolean }>;

/** The lightest file that suits the screen: 720p on phones and small frames, WebM where it is smaller. */
function pick(src: string, width: number) {
  const v = files[src];
  if (!v) return src;
  const need = width * Math.min(window.devicePixelRatio || 1, 2);
  if (v.sm && (need <= 1300 || window.innerWidth < 768)) return src.replace(/\.mp4$/, "-720.mp4");
  const probe = document.createElement("video");
  if (v.webm && probe.canPlayType('video/webm; codecs="vp9"') === "probably") return src.replace(/\.mp4$/, ".webm");
  return src;
}

/**
 * A silent looping film that fills its frame. The still comes first and is all that loads until
 * the frame is near the window; the film fades in once it is really playing. Every film obeys the
 * one switch in the corner (see film-switch.tsx), and visitors who prefer less motion or save
 * data keep the stills.
 */
export function Film({
  src,
  poster,
  label,
  className,
  fill = false,
  priority = false,
  sizes = "100vw",
  focus,
  hold = false,
  loop = true,
  ref,
  children,
}: {
  src?: string;
  poster?: string;
  /** What it shows, for screen readers. Leave out when it is only atmosphere. */
  label?: string;
  className?: string;
  /** Fill the nearest positioned parent. */
  fill?: boolean;
  /** Load the still at once (banners). */
  priority?: boolean;
  sizes?: string;
  /** Which part stays in view when cropped, e.g. "30% 50%". */
  focus?: string;
  /** Keep it still for now, e.g. while another picture covers it. */
  hold?: boolean;
  /** Off when another film follows this one. */
  loop?: boolean;
  ref?: React.Ref<HTMLVideoElement>;
  children?: React.ReactNode;
}) {
  const box = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  const entry = React.useRef<Parameters<typeof register>[0] | null>(null);
  React.useImperativeHandle(ref, () => video.current!, []);

  React.useEffect(() => {
    const el = video.current;
    const frame = box.current;
    if (!el || !frame || !src) return;
    const attach = () => {
      if (el.getAttribute("src")) return;
      el.src = pick(src, frame.offsetWidth);
    };
    const e = {
      el,
      ratio: 0,
      hold: false,
      start: () => {
        attach();
        if (el.paused) el.play().catch(() => {});
      },
      stop: () => {
        if (!el.paused) el.pause();
      },
    };
    entry.current = e;
    const off = register(e);
    const watcher = new IntersectionObserver(
      ([hit]) => {
        e.ratio = hit.isIntersecting ? (hit.intersectionRect.width * hit.intersectionRect.height) / (window.innerWidth * window.innerHeight) + 0.001 : 0;
        direct();
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );
    // Never before the page itself has loaded, so films do not compete with text and pictures.
    const watch = () => watcher.observe(frame);
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.removeEventListener("load", watch);
      watcher.disconnect();
      off();
      entry.current = null;
      el.removeAttribute("src");
      el.load();
    };
  }, [src]);

  React.useEffect(() => {
    if (entry.current && entry.current.hold !== hold) {
      entry.current.hold = hold;
      direct();
    }
  }, [hold, src]);

  return (
    <div
      ref={box}
      className={cn("film", fill && "film-fill", className)}
      style={focus ? ({ "--focus": focus } as React.CSSProperties) : undefined}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {poster ? <Image src={poster} alt="" fill sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} /> : null}
      {src ? (
        <video
          ref={video}
          muted
          loop={loop}
          playsInline
          preload="none"
          disablePictureInPicture
          tabIndex={-1}
          onPlaying={() => box.current?.setAttribute("data-rolling", "")}
        />
      ) : null}
      {children}
    </div>
  );
}
