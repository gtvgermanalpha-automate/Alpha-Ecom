"use client";

import Image from "next/image";
import * as React from "react";

/** One parcel's journey down the line, a picture per station. The next one opens over the last. */
export function LineFilm({ at, of }: { at: number; of: number }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [near, setNear] = React.useState(false);

  // All stations load together just before the section arrives, so no step waits for its picture.
  React.useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "80% 0px" });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div ref={box} className="film film-fill" role="img" aria-label="A parcel moving along a conveyor through seven machines, from an unpacked product to a finished delivery">
      {Array.from({ length: of }, (_, i) =>
        i === 0 || near ? (
          <div key={i} className="station" data-on={i <= at || undefined}>
            <Image src={`/films/line-${i + 1}.jpg`} alt="" fill loading={i === 0 ? "lazy" : "eager"} sizes="(max-width: 1024px) 100vw, 58vw" quality={78} />
          </div>
        ) : null
      )}
    </div>
  );
}
