"use client";

import * as React from "react";

const nothing = () => () => {};

/** While the page starts up, waits for `seen`. React keeps the finished HTML on screen meanwhile. */
function Gate({ seen, children }: { seen: () => Promise<void>; children: React.ReactNode }) {
  const startingUp = React.useSyncExternalStore(nothing, () => false, () => true);
  if (startingUp && typeof window !== "undefined") React.use(seen());
  return children;
}

/**
 * For interactive parts far down a page: shown from the first moment like everything else, but
 * their code only starts when the visitor comes near, so it never slows the first screen.
 */
export function WhenSeen({ children }: { children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [gate] = React.useState(() => {
    let open = () => {};
    const promise = new Promise<void>((r) => { open = r; });
    return { promise, open: () => open() };
  });
  const seen = React.useCallback(() => gate.promise, [gate]);

  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    const eye = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      gate.open();
      eye.disconnect();
    }, { rootMargin: "100% 0px" });
    eye.observe(el);
    return () => eye.disconnect();
  }, [gate]);

  return <div ref={box}><React.Suspense><Gate seen={seen}>{children}</Gate></React.Suspense></div>;
}
