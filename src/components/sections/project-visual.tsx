import Image from "next/image";

import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";
import { WorkVisual } from "@/components/visuals";

const ground = { Storefront: "bg-[#c9d3e6]", Listings: "bg-volt-soft", Mapping: "bg-ink", Campaigns: "bg-volt", Dispatch: "bg-[#ffd9b8]" } as const;

/** Large picture of a project: a demonstration on its own ground, or the uploaded picture. */
export function ProjectVisual({ project: p, tall }: { project: Project; tall?: boolean }) {
  if (p.visual === "Picture" && p.image?.startsWith("/")) {
    return (
      <div className={cn("relative overflow-hidden rounded-[10px] bg-mist", tall ? "aspect-[2/1]" : "aspect-[3/2]")}>
        <Image src={p.image} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 1000px" className="object-cover" />
      </div>
    );
  }
  const visual = p.visual === "Picture" ? "Storefront" : p.visual;
  return (
    <div className={cn("grid place-items-center overflow-hidden rounded-[10px] px-4 py-10 sm:px-12 sm:py-14 lg:px-16", !tall && "lg:min-h-[34rem]", ground[visual])}>
      <WorkVisual name={visual} className="w-full max-w-[42rem]" />
    </div>
  );
}
