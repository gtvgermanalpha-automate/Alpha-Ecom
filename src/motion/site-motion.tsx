"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The page change and the scroll motion.
 *
 * Following a link inside the site plays the browser's own view transition, so the next page is
 * cut in over the last one. The address changes at once, the back button is never delayed, and
 * a browser without view transitions simply opens the page.
 *
 * The scroll engine (GSAP and Lenis) is fetched after the page has loaded (see below for when), and never
 * for visitors who prefer less motion.
 */
export function SiteMotion() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = React.useRef<(() => void) | null>(null);

  // The new page is in the document: let the transition take its picture of it.
  React.useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  React.useEffect(() => {
    if (typeof document.startViewTransition !== "function") return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || calm()) return;
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (/^\/(admin|api)(\/|$)|\.[a-z0-9]+$/i.test(url.pathname)) return;
      e.preventDefault(); // Next's own link handler then steps aside

      const root = document.documentElement;
      const media = link.closest("[data-shared-scope]")?.querySelector("[data-shared]") ?? null;
      const box = media?.getBoundingClientRect();
      const shared = box && box.bottom > 0 && box.top < window.innerHeight ? media : null;
      shared?.setAttribute("data-shared-from", "");
      root.dataset.vt = shared ? "shared" : "cut";

      const go = () => router.push(url.pathname + url.search + url.hash);
      const change = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            // Pages are ready beforehand; if one is not, the wait is short and it opens plainly.
            const late = window.setTimeout(resolve, 1200);
            arrived.current = () => {
              window.clearTimeout(late);
              shared?.removeAttribute("data-shared-from");
              resolve();
            };
            go();
          })
      );
      change.ready.catch(() => {});
      change.finished.finally(() => {
        shared?.removeAttribute("data-shared-from");
        if (root.dataset.vt !== "list") delete root.dataset.vt;
      });
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  React.useEffect(() => {
    if (calm()) return;
    let off: (() => void) | undefined;
    let gone = false;
    let idle = 0;
    // With a mouse: in a quiet moment after the page has loaded, as buttons answer the pointer.
    // On a touch screen: with the first scroll, since nothing in the first window needs it.
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const wakers = ["wheel", "keydown", "scroll"] as const;
    const begin = () => {
      wakers.forEach((name) => window.removeEventListener(name, begin));
      if (idle) window.cancelIdleCallback?.(idle);
      import("@/motion/engine")
        .then(async ({ mount }) => {
          await document.fonts.ready;
          if (!gone) off = mount();
        })
        .catch(() => {
          // Without the engine the page keeps its plain layout.
          delete document.documentElement.dataset.motion;
        });
    };
    const rest = () => {
      if (window.scrollY > 0 || (!touch && typeof window.requestIdleCallback !== "function")) return begin();
      wakers.forEach((name) => window.addEventListener(name, begin, { passive: true, once: true }));
      if (!touch) idle = window.requestIdleCallback(begin, { timeout: 2500 });
    };
    if (document.readyState === "complete") rest();
    else window.addEventListener("load", rest, { once: true });
    return () => {
      gone = true;
      window.removeEventListener("load", rest);
      wakers.forEach((name) => window.removeEventListener(name, begin));
      if (idle) window.cancelIdleCallback?.(idle);
      off?.();
    };
  }, [pathname]);

  return null;
}
