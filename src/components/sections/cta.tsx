import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { buttonLabels, contactHref, sectionCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";
import { ConfluenceArt } from "@/components/visuals/confluence-art";

/**
 * Closing call to action: a full-width dark band that runs on into the footer. The footer's
 * own strip steps aside on pages that have it (see `.closing-cta` in globals.css).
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
    <section className="closing-cta on-dark relative isolate overflow-clip bg-petrol-800 text-white">
      <ConfluenceArt className="absolute inset-0 -z-10 size-full opacity-50 md:opacity-100 lg:[mask-image:linear-gradient(90deg,rgba(0,0,0,0.25)_38%,#000_60%)]" />
      <Container className="py-[clamp(5rem,4rem+6vw,10rem)]">
        <div className="max-w-[44rem]">
          <h2 className="display-1 text-white">{title}</h2>
          <p className="lead mt-6 max-w-[34rem] text-ink-soft">
            <RichInline text={description} light />
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild variant="cyan" size="xl">
              <Link href={contactHref(service)}>
                {buttonLabels.consultation}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline-white" size="xl">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail aria-hidden /> {sectionCopy.cta.emailLabel}
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
