"use client";

import * as React from "react";

type Area = { name: string; anchor: string };

/**
 * The bar of the service areas. It stays under the header (and moves up when the header leaves);
 * the area on screen fills with the logo's slab.
 */
export function AreaNav({ areas }: { areas: Area[] }) {
  const [active, setActive] = React.useState("");
  const bar = React.useRef<HTMLDivElement>(null);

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

  // On a phone the row is wider than the screen: keep the current name in view.
  React.useEffect(() => {
    const row = bar.current;
    const tab = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - 16 });
  }, [active]);

  return (
    <nav aria-label="Service areas" className="area-bar">
      <div ref={bar} className="area-tabs no-scrollbar">
        {areas.map((a) => (
          <a key={a.anchor} href={`#${a.anchor}`} aria-current={active === a.anchor ? "true" : undefined} className="area-tab">
            {a.name}
          </a>
        ))}
      </div>
    </nav>
  );
}
