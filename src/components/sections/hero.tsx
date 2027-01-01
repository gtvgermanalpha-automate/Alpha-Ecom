"use client";

import * as React from "react";

import { cn, keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { ButtonLink } from "@/components/ui/button";

type Cta = { label: string; href: string };

/**
 * The opening. The logo stands in the studio at night with parcels running through its letters.
 * Scrolling opens the middle letter and daylight comes through it: the same shot, the same
 * parcels, now in the day, with what Alpha does. Without scroll timelines the two simply follow
 * each other.
 */
export function Hero({ title, subtitle, primary, secondary, day, figures }: {
  title: string;
  subtitle: string;
  primary: Cta;
  secondary: Cta;
  day: { title: string; description: string };
  figures: { value: string; label: string }[];
}) {
  const night = React.useRef<HTMLVideoElement>(null);
  const light = React.useRef<HTMLVideoElement>(null);

  // Both films show the same moment, so the edge of the light passes across one scene.
  React.useEffect(() => {
    const id = setInterval(() => {
      const [a, b] = [night.current, light.current];
      if (a && b && !a.paused && !b.paused && a.duration && Math.abs(a.currentTime - b.currentTime) > 0.07 && a.currentTime < a.duration - 0.3) b.currentTime = a.currentTime + 0.03;
    }, 700);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="opening bg-ink">
      <div className="opening-stage">
        <div className="opening-night on-dark overflow-clip bg-ink text-white">
          <div className="opening-zoom absolute"><Film ref={night} name="gates" fill priority focus="92% 62%" /></div>
          <Copy>
            <h1 className="t-d1 opening-title lg:col-span-8">{keep(title)}</h1>
            <div className="lg:col-span-4 lg:pt-2">
              <p className="t-lead max-w-[44ch] text-body-dark lg:text-white/85">{keep(subtitle)}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ButtonLink href={primary.href} className="max-sm:min-h-12 max-sm:px-6">{primary.label}</ButtonLink>
                <a href={secondary.href.replace(/^\/#/, "#")} className="wire">{secondary.label}</a>
              </div>
            </div>
          </Copy>
        </div>

        <div className="opening-day on-flame overflow-clip bg-flame text-ink">
          <div className="opening-zoom absolute"><Film ref={light} name="gates-day" fill focus="92% 62%" /></div>
          <Copy>
            <h2 className="t-d1 opening-title lg:col-span-8">{keep(day.title)}</h2>
            <div className="lg:col-span-4 lg:pt-2">
              <p className="t-lead max-w-[46ch] font-[450]">{keep(day.description)}</p>
              <dl className="mt-5 flex gap-x-8">
                {figures.map((f) => (
                  <div key={f.label} className="flex flex-col-reverse justify-end">
                    <dt className="t-small mt-1 max-w-[13ch] leading-snug">{keep(f.label)}</dt>
                    <dd className="font-display text-[clamp(2rem,3vw,3rem)] font-[500] leading-none tracking-[-0.045em]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Copy>
        </div>
      </div>
    </section>
  );
}

const Copy = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("opening-copy wrap relative grid items-start gap-x-10 gap-y-5 lg:grid-cols-12", className)}>{children}</div>
);
