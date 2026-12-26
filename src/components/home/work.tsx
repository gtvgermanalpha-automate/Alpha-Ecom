import Image from "next/image";
import Link from "next/link";

import { buttonLabels, projectHref, projectSelection, sectionCopy, serviceOf, type Project } from "@/lib/content";
import { projectFilm } from "@/lib/films";
import { Film } from "@/components/film/film";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";
import { filledResults } from "@/components/work/results";
import { splitVoices, Voices } from "@/components/type/voices";

/**
 * Case studies as a reel: one project fills the window at a time and the next is cut in over it
 * along the logo's edge. In the dashboard's order. Without motion they simply follow each other.
 */
export function Work() {
  const reel = projectSelection(5);
  if (!reel.length) return null;
  const { title, description } = sectionCopy.caseStudies;
  return (
    <section id="case-studies" className="bg-background">
      <Container size="wide" className="grid gap-x-12 gap-y-6 pb-[clamp(2.5rem,5vw,5rem)] pt-[clamp(5rem,10vw,10rem)] lg:grid-cols-12 lg:items-end">
        <h2 className="display-1 lg:col-span-8" data-m="lines">
          <Voices text={title} />
        </h2>
        <div className="lg:col-span-4" data-m="rise">
          <p className="lead max-w-[26rem] text-ink-soft">
            <RichInline text={description} />
          </p>
          <Link href="/portfolio" className="text-link mt-6">
            {buttonLabels.viewAllCaseStudies}
          </Link>
        </div>
      </Container>
      <div className="reel on-dark" data-scene="reel" style={{ "--n": reel.length } as React.CSSProperties}>
        <ul className="reel-stage">
          {reel.map((p, i) => (
            <li key={p.slug} data-frame className="reel-frame" style={{ zIndex: i }} data-shared-scope>
              <Frame project={p} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Where each project's words stand, so no two frames in a row share a layout. */
const PLACES = ["at-foot", "at-right", "at-top"];

function Frame({ project, index }: { project: Project; index: number }) {
  const film = projectFilm(project);
  const still = film?.poster ?? (project.image?.trim() || "/videos/film/dusk.jpg");
  const results = filledResults(project.results).slice(0, 2);
  const [first, second] = splitVoices(project.title);
  return (
    <Link href={projectHref(project)} className={`reel-link ${PLACES[index % PLACES.length]}`} data-tag="Open the case study">
      <div className="reel-media" data-shared>
        {film ? <Film src={film.src} poster={film.poster} fill /> : <Image src={still} alt="" fill sizes="100vw" className="object-cover" />}
      </div>
      <div className="reel-words">
        <p className="text-[1.0625rem] text-white/85">{serviceOf(project)}</p>
        <h3 className={project.title.length > 24 ? "reel-title is-long" : "reel-title"}>
          <span className="block">{first}</span> {second ? <span className="voice-serif block">{second}</span> : null}
        </h3>
        <div className="reel-foot">
          <p className="lead max-w-[26rem] text-white/90">
            <RichInline text={project.excerpt} light links={false} />
          </p>
          {results.map((r) => (
            <p key={r.label} className="max-w-[11rem]">
              <span className="block font-serif text-[clamp(2.5rem,4vw,4.25rem)] leading-[0.9] tracking-[-0.03em] text-white">{r.value}</span>
              <span className="mt-2 block text-[0.9375rem] leading-snug text-white/80">{r.label}</span>
            </p>
          ))}
        </div>
      </div>
    </Link>
  );
}
