"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * A muted, looping background clip with one play / pause control.
 * It is fetched and started only once it is on screen (and stops when it leaves), shows
 * its poster to visitors who prefer reduced motion or save data, and never plays sound.
 */
export function Clip({
  src,
  poster,
  label,
  className,
  controlClassName,
  children,
}: {
  src: string;
  poster?: string;
  /** What the clip shows, for screen readers. */
  label: string;
  className?: string;
  controlClassName?: string;
  /** Overlaid content, e.g. a caption. */
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);
  const wanted = React.useRef(true); // false once the visitor pauses it themselves

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData) {
      wanted.current = false;
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wanted.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 }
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
    <div className={cn("relative isolate overflow-hidden bg-petrol-900", className)}>
      <video
        ref={ref}
        className="absolute inset-0 -z-10 size-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className={cn(
          "absolute grid cursor-pointer place-items-center rounded-full bg-white text-petrol-900 shadow-raise transition-transform duration-200 ease-out hover:scale-105 active:scale-95",
          controlClassName ?? "left-1/2 top-1/2 size-16 -translate-x-1/2 -translate-y-1/2"
        )}
      >
        {playing ? <Pause className="size-[38%]" aria-hidden /> : <Play className="size-[38%] translate-x-[6%]" aria-hidden />}
      </button>
    </div>
  );
}
