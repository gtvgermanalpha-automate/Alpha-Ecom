"use client";

import { usePathname, useRouter } from "next/navigation";
import * as React from "react";

/**
 * Page changes open from the point that was pressed (see "Page change" in globals.css).
 * Only plain clicks on links to another page of this site; everything else is left alone, and
 * browsers without view transitions, or visitors who prefer less motion, get the normal change.
 */
export function PageChange() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  // Fetch a page as soon as someone reaches for its link, so it is there when they press.
  React.useEffect(() => {
    const reached = new Set<string>();
    const onReach = (e: Event) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname || /^\/(admin|api)|\.\w+$/.test(a.pathname)) return;
      if (reached.has(a.pathname)) return;
      reached.add(a.pathname);
      router.prefetch(a.pathname + a.search);
    };
    const on = { capture: true, passive: true } as const;
    for (const type of ["pointerover", "touchstart", "focusin"]) document.addEventListener(type, onReach, on);
    return () => {
      for (const type of ["pointerover", "touchstart", "focusin"]) document.removeEventListener(type, onReach, on);
    };
  }, [router]);

  React.useEffect(() => {
    if (!document.startViewTransition) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname) return;
      if (/^\/(admin|api)|\.\w+$/.test(a.pathname) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      const r = a.getBoundingClientRect();
      const root = document.documentElement.style;
      root.setProperty("--px", `${e.clientX || r.left + r.width / 2}px`);
      root.setProperty("--py", `${e.clientY || r.top + r.height / 2}px`);
      const to = a.pathname + a.search + a.hash;
      document.startViewTransition(
        () =>
          new Promise<void>((done) => {
            arrived.current = () => requestAnimationFrame(() => done());
            setTimeout(done, 1200); // never hold the page for a slow connection
            router.push(to);
          })
      );
    };
    // Capture phase, before the link's own handler, which stands back once the click is taken.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
