import Link from "next/link";

import { projectHref, serviceOf, type Project } from "@/lib/content";
import { RichInline } from "@/components/shared/rich-text";
import { ProjectPicture } from "@/components/work/project-picture";
import { filledResults } from "@/components/work/results";

/** A related project at the foot of a case study. */
export function ProjectCard({ project, variant }: { project: Project; variant: number }) {
  const [first] = filledResults(project.results);
  return (
    <article className="group relative">
      <ProjectPicture
        src={project.cardImage?.trim() || project.image?.trim()}
        variant={variant}
        sizes="(min-width: 768px) 540px, 100vw"
        className="aspect-[3/2] rounded-2xl"
      />
      <div className="mt-6 flex items-start justify-between gap-6">
        <div className="min-w-0">
          <p className="font-medium text-accent-ink">{serviceOf(project)}</p>
          <h3 className="display-3 mt-1.5 text-ink">
            <Link
              href={projectHref(project)}
              className="decoration-line-strong decoration-2 underline-offset-[6px] after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-[30rem] leading-relaxed text-ink-soft">
            <RichInline text={project.excerpt ?? ""} links={false} />
          </p>
        </div>
        {first ? (
          <p className="max-w-[8rem] shrink-0 text-right">
            <span className="block text-3xl font-semibold tracking-[-0.045em] text-ink">{first.value}</span>
            <span className="mt-1 block text-sm leading-snug text-ink-soft">{first.label}</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
