import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { homeContent, processSteps, sectionCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Icon } from "@/lib/icons";

/** How the work runs, as stages on one line that fills while it scrolls by. */
export function Process() {
  if (!processSteps.length) return null;
  return (
    <Section tone="mist" id="process">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          title={sectionCopy.process.title}
          description={sectionCopy.process.description}
          className="max-w-[40rem]"
        />
        <Button asChild size="lg" className="self-start lg:self-auto">
          <Link href={homeContent.processCta.href}>
            {homeContent.processCta.label} <ArrowRight aria-hidden />
          </Link>
        </Button>
      </div>

      <ol
        className="stages mt-[clamp(2.5rem,2rem+3vw,5rem)] grid gap-y-10 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-x-10"
        style={{ "--steps": processSteps.length } as React.CSSProperties}
      >
        {processSteps.map((step, i) => (
          <li key={step.slug ?? i} className="relative z-10 grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 lg:block">
            <span className="grid size-12 place-items-center rounded-full bg-petrol-800 text-habanero ring-8 ring-wash">
              <Icon name={step.icon} className="size-5" aria-hidden />
            </span>
            <div className="pt-1.5 lg:pt-8">
              <h3 className="text-xl font-semibold leading-tight tracking-tight text-ink sm:text-2xl">
                <span className="text-accent-ink">{i + 1}.</span> {step.title}
              </h3>
              <p className="mt-3 max-w-[22rem] leading-relaxed text-ink-soft">
                <RichInline text={step.description} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
