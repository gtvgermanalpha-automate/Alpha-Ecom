"use client";

import * as React from "react";
import Image from "next/image";

/**
 * Shows logos at the same optical size whatever their shape. A wide wordmark
 * and a square mark given the same height look very different in size, so each
 * logo is sized to cover the same area: wide ones get shorter and wider, square
 * ones taller and narrower. The size is worked out from the file's own
 * proportions once it loads.
 */
export function EqualLogo({
  src,
  alt = "",
  area,
  maxWidth,
  maxHeight,
}: {
  src: string;
  alt?: string;
  /** Target area in square pixels, shared by every logo in the row. */
  area: number;
  maxWidth: number;
  maxHeight: number;
}) {
  // Until the file loads, assume a typical 2.5:1 wordmark.
  const [ratio, setRatio] = React.useState(2.5);
  const ref = React.useRef<HTMLImageElement>(null);

  // The file may already be loaded before this runs (cached, or loaded ahead of
  // the page's scripts), in which case `onLoad` never fires: read it directly.
  React.useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
  }, [src]);

  let width = Math.sqrt(area * ratio);
  let height = Math.sqrt(area / ratio);
  const shrink = Math.min(1, maxWidth / width, maxHeight / height);
  width *= shrink;
  height *= shrink;

  return (
    <Image
      ref={ref}
      src={src}
      alt={alt}
      width={Math.round(maxWidth * 2)}
      height={Math.round(maxHeight * 2)}
      onLoad={(e) => {
        const { naturalWidth, naturalHeight } = e.currentTarget;
        if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
      }}
      style={{ width: `${width}px`, height: `${height}px` }}
      className="object-contain"
    />
  );
}
