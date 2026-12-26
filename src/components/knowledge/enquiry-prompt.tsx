import Link from "next/link";

import { buttonLabels, contactHref, pageCopy, type Marketplace } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * Between two sections of an article: the service that does what the article explains. The one
 * dark place in the text; it runs on to the edge of the page.
 */
export function EnquiryPrompt({ service }: { service?: Marketplace }) {
  const text = service?.blurb?.trim() || pageCopy.blog.ctaDescription;
  return (
    <aside aria-label="Work with us" className="handover on-dark">
      <p className="display-2 text-ink">
        <Voices text="Would you rather hand this over?" />
      </p>
      {text ? (
        <p className="lead mt-5 max-w-[34rem] text-ink-soft">
          <RichInline text={text} light />
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
        <Button asChild variant="cyan" size="xl">
          <Link href={contactHref(service?.slug)}>{buttonLabels.consultation}</Link>
        </Button>
        {service ? (
          <Link href={`/services/${service.slug}`} className="text-link">
            See {service.name}
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
