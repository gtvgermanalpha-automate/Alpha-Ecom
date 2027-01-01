"use client";

import * as React from "react";

import { films } from "@/components/film/store";

/**
 * One parcel's journey down the line. It is a single take: choosing a later station plays the
 * film up to it, an earlier one cuts back. With films switched off it shows the station as a still.
 */
export function LineFilm({ at, of }: { at: number; of: number }) {
  const box = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  const [near, setNear] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "60% 0px" });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  React.useEffect(() => {
    const el = video.current;
    if (!el || !ready) return;
    const target = ((at + 0.5) / of) * el.duration;
    const gap = target - el.currentTime;
    if (gap < 0 || !films.allowed()) {
      el.pause();
      if (Math.abs(gap) > 0.05) el.currentTime = target;
      return;
    }
    // A longer way to go is taken faster, so the picture is never far behind the page.
    el.playbackRate = Math.min(8, Math.max(1, gap / 1.5));
    el.play().catch(() => { el.currentTime = target; });
    let id = 0;
    const watch = () => {
      if (el.currentTime >= target - 0.02) return el.pause();
      id = requestAnimationFrame(watch);
    };
    watch();
    return () => cancelAnimationFrame(id);
  }, [at, of, ready]);

  return (
    <div ref={box} className="film film-fill" role="img" aria-label="A parcel moving along a conveyor through seven machines, from an unpacked product to a finished delivery">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/films/line.jpg" alt="" loading="lazy" decoding="async" />
      <video ref={video} muted playsInline preload="auto" disablePictureInPicture tabIndex={-1} style={{ opacity: ready ? 1 : 0 }}
        src={near ? (innerWidth < 768 ? "/films/line-sm.mp4" : "/films/line.mp4") : undefined} onLoadedData={() => setReady(true)} />
    </div>
  );
}
