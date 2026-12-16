"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";

/**
 * A muted, looping clip that fills its parent section as the background, with a
 * small play / pause control in the lower-right corner.
 *
 * The parent must be `relative isolate`: the clip sits behind the section's
 * content and the control sits above it. The clip plays only while the section
 * is on screen, shows its still frame for visitors who prefer reduced motion,
 * and never plays sound.
 */
export function BackdropClip({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const wanted = React.useRef(true); // false once the visitor pauses it themselves

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      wanted.current = false;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      wanted.current = true;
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
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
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
