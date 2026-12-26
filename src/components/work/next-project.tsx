import Link from "next/link";

import { projectHref, serviceOf, type Project } from "@/lib/content";
import { projectFilm } from "@/lib/films";
import { ProjectPicture } from "@/components/work/project-picture";

/** The way out of a case study: the next project, across the whole window. */
export function NextProject({ project }: { project: Project }) {
  return (
    <div data-shared-scope>
      <Link href={projectHref(project)} className="next-project on-dark" data-tag="Next case study">
        <div className="absolute inset-0 -z-10" data-shared>
          <ProjectPicture src={project.image?.trim()} film={projectFilm(project)} sizes="100vw" className="size-full" />
        </div>
        <div className="next-words">
          <p className="text-lg text-white/85">Next case study</p>
          <p className={project.title.length > 24 ? "reel-title is-long" : "reel-title"}>{project.title}</p>
          <p className="mt-5 text-lg text-white/85">{serviceOf(project)}</p>
        </div>
      </Link>
    </div>
  );
}
