import Image from "next/image";

import { cn } from "@/lib/utils";
import { CardArt } from "@/components/visuals/card-art";

/** A project's picture filling its frame, or the site artwork when it has none. */
export function ProjectPicture({
  src,
  alt = "",
  variant = 0,
  sizes,
  priority,
  className,
}: {
  src?: string;
  alt?: string;
  /** Which artwork stands in, so neighbours differ. */
  variant?: number;
  sizes: string;
  priority?: boolean;
  /** Shape and radius of the frame. */
  className?: string;
}) {
  return (
    <div className={cn("frame relative isolate overflow-hidden bg-petrol-800", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
        />
      ) : (
        <CardArt variant={variant} />
      )}
    </div>
  );
}
