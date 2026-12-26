import Link from "next/link";

import { buttonLabels, contactHref, sectionCopy, whyUs } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";

/** Why choose Alpha: the heading stays on the left while the reasons run down the right. */
export function WhyUs() {
  return (
    <Section tone="luster" id="why-us">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading title={sectionCopy.whyUs.title} description={sectionCopy.whyUs.description} />
            <Button asChild size="xl" className="mt-9">
              <Link href={contactHref()}>{buttonLabels.talkToUs}</Link>
            </Button>
          </div>
        </div>

        <ul className="border-t border-line-strong lg:col-span-7">
          {whyUs.map((reason, i) => (
            <li
              key={reason.slug ?? i}
              className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-5 border-b border-line-strong py-8 sm:gap-x-7 lg:py-9"
            >
              <Icon name={reason.icon} className="mt-1 size-6 text-accent-ink" strokeWidth={1.6} aria-hidden />
              <div>
                <h3 className="display-3 text-ink">{reason.title}</h3>
                <p className="mt-3 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
                  <RichInline text={reason.description ?? ""} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
