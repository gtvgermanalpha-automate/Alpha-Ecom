import Image from "next/image";

import { FILMS, type FilmSource } from "@/lib/films";
import { cn } from "@/lib/utils";
import { Film } from "@/components/film/film";

/** A project's film or picture filling its frame. Its parent (or className) gives the size. */
export function ProjectPicture({
  src,
  film,
  alt = "",
  sizes,
  priority,
  className,
}: {
  src?: string;
  film?: FilmSource;
  alt?: string;
  sizes: string;
  priority?: boolean;
  /** Shape of the frame. */
  className?: string;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-petrol-900", className)}>
      {film ? (
        <Film src={film.src} poster={film.poster} label={alt || undefined} sizes={sizes} priority={priority} fill />
      ) : (
        // A project without a picture gets a still from the site's own films.
        <Image src={src || FILMS.dusk.poster} alt={src ? alt : ""} fill priority={priority} fetchPriority={priority ? "high" : undefined} sizes={sizes} className="object-cover" />
      )}
    </div>
  );
}
