import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonLabels, whyUs, sectionCopy } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { EcosystemVisual } from "@/components/visuals/ecosystem-visual";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Why choose Alpha: an editorial split. The heading stays pinned on the left
 * while the reasons run down the right as icon-led rows separated by hairlines.
 */
export function WhyUs() {
  return (
    <Section tone="luster" id="why-us">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
            titleClassName="is-compact"
              eyebrow={sectionCopy.whyUs.eyebrow}
              title={sectionCopy.whyUs.title}
              description={sectionCopy.whyUs.description}
            />
            <Button asChild size="lg" className="mt-9">
              <Link href="/contact">
                {buttonLabels.talkToUs}
                <span className="arrow-badge bg-white/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
            <div className="edge-dark mt-10 hidden overflow-hidden rounded-2xl bg-petrol-800 lg:block">
              <EcosystemVisual className="w-full" />
            </div>
          </div>
        </div>

        <RevealGroup as="ul" className="border-t border-navy/12 lg:col-span-7" stagger={0.05}>
          {whyUs.map((feature) => (
            <RevealItem as="li" key={feature.title} className="border-b border-navy/12">
              <div className="group grid grid-cols-[auto_1fr] gap-x-5 py-7 sm:gap-x-7">
                <span className="grid size-12 place-items-center rounded-lg bg-surface text-habanero-600 ring-1 ring-luster-100 transition-colors duration-200 group-hover:bg-(image:--accent-fill) group-hover:text-white">
                  <Icon name={feature.icon} className="size-5.5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug text-navy">{feature.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
                    <RichInline text={feature.description} />
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
