"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

type Area = { name: string; anchor: string };

/**
 * Slim bar under the Services page banner that sticks below the header while
 * the three service-area groups scroll by, with the group on screen lit up.
 */
export function AreaNav({ areas }: { areas: Area[] }) {
  const [active, setActive] = React.useState(areas[0]?.anchor ?? "");

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // The group whose top has passed under the header and this bar is the one on screen.
      let current = areas[0]?.anchor ?? "";
      for (const a of areas) {
        const el = document.getElementById(a.anchor);
        if (el && el.getBoundingClientRect().top <= 140) current = a.anchor;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [areas]);

  return (
    <nav
      aria-label="Service areas"
      className="sticky top-[var(--header-h)] z-30 border-b border-luster-100 bg-white/85 backdrop-blur-xl"
    >
      <Container className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2.5">
        {areas.map((a) => (
          <a
            key={a.anchor}
            href={`#${a.anchor}`}
            aria-current={active === a.anchor ? "true" : undefined}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200",
              active === a.anchor
                ? "bg-midnight text-white"
                : "text-navy/75 hover:bg-luster-50 hover:text-navy"
            )}
          >
            {a.name}
          </a>
        ))}
      </Container>
    </nav>
  );
}
