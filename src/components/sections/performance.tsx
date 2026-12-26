import Link from "next/link";

import { homeContent, sectionCopy, stats } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * The company's own figures over the city at dusk. The film starts as a sliver at the logo's
 * angle and opens to the whole window; then the figures pass one at a time.
 */
export function Performance() {
  const { primary, secondary } = homeContent.performanceCtas;
  return (
    <section
      className="figures on-dark"
      data-scene="progress"
      style={{ "--n": stats.length } as React.CSSProperties}
      aria-label={sectionCopy.performance.title}
    >
      <div className="figures-stage">
        <div className="figures-film">
          <Film src={FILMS.dusk.src} poster={FILMS.dusk.poster} fill />
        </div>
        <div className="figures-head">
          <h2 className="display-1">
            <Voices text={sectionCopy.performance.title} />
          </h2>
          {sectionCopy.performance.description ? (
            <p className="lead mt-6 max-w-[32rem]">
              <RichInline text={sectionCopy.performance.description} light />
            </p>
          ) : null}
        </div>
        {stats.length ? (
          <dl className="figures-list">
            {stats.map((s, i) => (
              <div key={s.label} style={{ "--i": i } as React.CSSProperties}>
                <dt>{s.label}</dt>
                <dd>
                  {s.prefix}
                  {s.value.toLocaleString("en-GB")}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="figures-foot">
          <Button asChild variant="cyan" size="lg">
            <Link href={primary.href} data-magnet>
              {primary.label}
            </Link>
          </Button>
          <Button asChild variant="outline-white" size="lg">
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
