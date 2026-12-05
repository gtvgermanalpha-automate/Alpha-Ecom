import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { whyUs, sectionCopy } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

/**
 * Why choose Alpha: an editorial split. The heading stays pinned on the left
 * while the reasons run down the right as icon-led rows separated by hairlines.
 */
export function WhyUs() {
  return (
    <Section tone="white">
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
                Talk to us
                <span className="arrow-badge bg-white/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
          </div>
        </div>

        <RevealGroup as="ul" className="border-t border-navy/12 lg:col-span-7" stagger={0.05}>
          {whyUs.map((feature) => (
            <RevealItem as="li" key={feature.title} className="border-b border-navy/12">
              <div className="group grid grid-cols-[auto_1fr] gap-x-5 py-7 sm:gap-x-7">
                <span className="grid size-12 place-items-center rounded-lg border border-aster-200 bg-white text-aster-700 transition-colors duration-200 group-hover:border-habanero group-hover:text-habanero">
                  <Icon name={feature.icon} className="size-5.5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-snug text-navy">{feature.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </Section>
  );
}
