import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeContent, processSteps, sectionCopy } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { OperationsVisual } from "@/components/visuals/operations-visual";

/**
 * "How Alpha works": the numbered process on the left, the operations
 * dashboard illustration pinned on the right while the steps scroll.
 */
export function Process() {
  return (
    <Section tone="white" id="process">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            titleClassName="is-compact"
            eyebrow={sectionCopy.process.eyebrow}
            title={sectionCopy.process.title}
            description={sectionCopy.process.description}
          />

          <RevealGroup as="ul" className="mt-10 border-t border-navy/12" stagger={0.06}>
            {processSteps.map((step) => (
              <RevealItem as="li" key={step.title} className="border-b border-navy/12">
                <div className="grid grid-cols-[3.25rem_1fr] gap-x-4 py-6">
                  <span
                    className="font-display text-2xl font-extrabold leading-none tracking-tight text-aster-600"
                    aria-hidden
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-navy">{step.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-9">
            <Button asChild variant="navy" size="lg">
              <Link href={homeContent.processCta.href}>
                {homeContent.processCta.label}
                <span className="arrow-badge bg-white/15">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal direction="left" className="lg:sticky lg:top-28">
            <OperationsVisual className="w-full" />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
