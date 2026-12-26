import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { buttonLabels, contactHref, sectionCopy } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * The end of every page: a film seen through the logo itself, larger than the window, running on
 * into the footer. The footer's own strip steps aside on pages that have it (see globals.css).
 */
export function CTA({
  title = sectionCopy.cta.title,
  description = sectionCopy.cta.description,
  service,
}: {
  title?: string;
  description?: string;
  /** Slug of the service the page is about, filled in on the enquiry form. */
  service?: string;
}) {
  return (
    <section className="closing-cta closing on-dark">
      <div className="closing-mark" aria-hidden>
        <Film src={FILMS.photographer.src} poster={FILMS.photographer.poster} fill />
      </div>
      <div className="closing-copy">
        <h2 className="display-1 max-w-[15ch]" data-m="lines">
          <Voices text={title} />
        </h2>
        <div className="closing-foot">
          <p className="lead max-w-[32rem] text-white/85">
            <RichInline text={description} light />
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="cyan" size="xl">
              <Link href={contactHref(service)} data-magnet>
                {buttonLabels.consultation}
              </Link>
            </Button>
            <Button asChild variant="outline-white" size="xl">
              <a href={`mailto:${siteConfig.email}`}>{sectionCopy.cta.emailLabel}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
