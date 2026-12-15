"use client";

import * as React from "react";
import { BadgeCheck, LayoutGrid, Layers } from "lucide-react";

import { cn } from "@/lib/utils";
import { sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { TwoTone } from "@/components/shared/section-heading";

const TABS = [
  { id: "services", label: "What we do", icon: Layers },
  { id: "capabilities", label: "What we handle", icon: LayoutGrid },
  { id: "case-studies", label: "Success stories", icon: BadgeCheck },
] as const;

/** Big centred two-tone statement that opens the page body. */
export function HomeIntro() {
  return (
    <section className="bg-background pb-6 pt-[clamp(4rem,3rem+5vw,7rem)]">
      <Container className="text-center">
        <h2 className="display-2 mx-auto max-w-4xl text-navy">
          <TwoTone text={sectionCopy.services.title} />
        </h2>
      </Container>
    </section>
  );
}

/**
 * Segmented control that jumps between the three main home sections. It stays
 * pinned under the header while those sections are on screen and marks the one
 * being read. Rendered inside the wrapper that holds those sections, so it
 * lets go once the visitor scrolls past them.
 */
export function HomeSectionNav() {
  const [current, setCurrent] = React.useState<string>(TABS[0].id);

  React.useEffect(() => {
    const targets = TABS.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      // A band across the upper-middle of the viewport decides which section is "current".
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.6, 1] }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none sticky top-[4.25rem] z-30 flex justify-center px-4 py-4">
      <nav
        aria-label="Sections on this page"
        className="pointer-events-auto flex max-w-full gap-1 overflow-x-auto rounded-xl border border-luster-100 bg-luster shadow-soft p-1"
      >
        {TABS.map((tab) => {
          const active = tab.id === current;
          const Icon = tab.icon;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-200 sm:px-4",
                active ? "bg-accent-fill text-midnight" : "bg-luster-50 text-navy/60 hover:text-navy"
              )}
            >
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-md transition-colors duration-200",
                  active ? "bg-white/20" : "bg-luster-100"
                )}
              >
                <Icon className="size-4" aria-hidden />
              </span>
              {tab.label}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
