"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";

/**
 * A muted, looping clip that fills its parent section as the background, with a
 * small play / pause control in the lower-right corner.
 *
 * The parent must be `relative isolate`: the clip sits behind the section's
 * content and the control sits above it, and the section puts its own still picture
 * behind the clip. The clip plays only while the section
 * is on screen and never plays sound. Visitors who prefer reduced motion, or
 * who are on Data Saver or a 2G connection, get the still frame and the clip is
 * not downloaded unless they press play.
 */
export function BackdropClip({ src, label }: { src: string; label: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const wanted = React.useRef(true); // false once the visitor pauses it themselves, or never started it

  // The source is attached here rather than in the markup, so a visitor who
  // will not see the clip never starts downloading it.
  const attach = React.useCallback(() => {
    const video = ref.current;
    if (video && !video.getAttribute("src")) {
      video.preload = "auto";
      video.src = src;
      video.load();
    }
  }, [src]);

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      connection?.saveData ||
      /(^|-)2g$/.test(connection?.effectiveType ?? "")
    ) {
      wanted.current = false;
    }

    // The clip is fetched when its section is first on screen, and never before the page itself
    // has loaded, so it does not compete with the text and pictures.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) {
          attach();
          video.play().catch(() => {});
        } else video.pause();
      },
      { threshold: 0.15 }
    );
    const watch = () => observer.observe(video);
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch, { once: true });
    return () => {
      window.removeEventListener("load", watch);
      observer.disconnect();
    };
  }, [attach]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      wanted.current = true;
      attach();
      video.play().catch(() => {});
    } else {
      wanted.current = false;
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 -z-20 size-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute bottom-5 right-5 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/30 bg-petrol-900/55 text-white backdrop-blur-md transition-[background-color,transform] duration-200 ease-out hover:bg-petrol-900/80 active:scale-95 sm:bottom-7 sm:right-7"
      >
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4 translate-x-px" aria-hidden />}
      </button>
    </>
  );
}
