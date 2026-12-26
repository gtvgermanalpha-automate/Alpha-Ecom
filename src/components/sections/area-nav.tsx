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
  const [active, setActive] = React.useState("");

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // The group whose top has passed under the header and this bar is the one on screen; none is yet above the first.
      let current = "";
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
      className="sticky top-[var(--header-h)] z-30 border-b border-line bg-background/95 backdrop-blur-md"
    >
      <Container className="no-scrollbar flex gap-x-7 overflow-x-auto">
        {areas.map((a) => (
          <a
            key={a.anchor}
            href={`#${a.anchor}`}
            aria-current={active === a.anchor ? "true" : undefined}
            className={cn(
              "inline-flex min-h-12 shrink-0 items-center whitespace-nowrap border-b-2 text-[0.95rem] font-semibold outline-offset-[-3px] transition-colors duration-200",
              active === a.anchor ? "border-accent-ink text-ink" : "border-transparent text-ink-soft hover:text-ink"
            )}
          >
            {a.name}
          </a>
        ))}
      </Container>
    </nav>
  );
}
