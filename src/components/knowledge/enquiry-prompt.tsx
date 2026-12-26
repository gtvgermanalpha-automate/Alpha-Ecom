import Link from "next/link";

import { buttonLabels, contactHref, pageCopy, type Marketplace } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";

/** Between two sections of an article: the service that does what the article explains. */
export function EnquiryPrompt({ service }: { service?: Marketplace }) {
  const text = service?.blurb?.trim() || pageCopy.blog.ctaDescription;
  return (
    <aside aria-label="Work with us" className="mt-14 rounded-2xl bg-wash p-6 sm:p-9">
      <p className="display-3 text-ink">Would you rather hand this over?</p>
      {text ? (
        <p className="mt-3 max-w-[36rem] leading-relaxed text-ink-soft">
          <RichInline text={text} />
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button asChild size="lg">
          <Link href={contactHref(service?.slug)}>{buttonLabels.consultation}</Link>
        </Button>
        {service ? (
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line-strong underline-offset-[6px] transition-colors hover:decoration-accent-ink"
          >
            See {service.name}
          </Link>
        ) : null}
      </div>
    </aside>
  );
}
