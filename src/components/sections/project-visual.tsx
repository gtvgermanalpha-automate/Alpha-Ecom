import Image from "next/image";

import type { Project, Visual } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";
import { WorkVisual } from "@/components/visuals";

const film: Record<Visual, FilmName> = { Storefront: "shopfront", Listings: "market", Mapping: "ride", Campaigns: "climb", Dispatch: "racks" };

/** Large picture of a project: its screen, standing in the studio. An uploaded picture replaces both. */
export function ProjectVisual({ project: p, tall, flip }: { project: Project; tall?: boolean; flip?: boolean }) {
  if (p.visual === "Picture" && p.image?.startsWith("/")) {
    return (
      <div className={cn("frame relative bg-mist", tall ? "aspect-[2/1]" : "aspect-[16/9]")}>
        <Image src={p.image} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 1400px" className="object-cover transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.03]" />
      </div>
    );
  }
  const visual = p.visual === "Picture" ? "Storefront" : p.visual;
  return (
    <div className="frame parallax relative flex min-h-[30rem] items-end lg:aspect-[16/8.4] lg:items-center">
      <Film name={film[visual]} fill sizes="(max-width: 1536px) 100vw, 1424px" />
      <div className={cn("rise relative w-full p-4 pt-52 sm:p-10 sm:pt-60 lg:w-[56%] lg:max-w-[46rem] lg:p-14", flip && "lg:ml-auto")}>
        <WorkVisual name={visual} />
      </div>
    </div>
  );
}
