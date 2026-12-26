import Link from "next/link";

import { homeContent, processSteps, sectionCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * How the work runs, as a road walked from left to right: scrolling moves along it. On a phone,
 * or without motion, the stages stand under each other.
 */
export function Process() {
  if (!processSteps.length) return null;
  return (
    <section id="process" className="road" data-scene="track" style={{ "--n": processSteps.length } as React.CSSProperties}>
      <div className="road-stage">
        <div className="road-track" data-track>
          <div className="road-head">
            <h2 className="display-1">
              <Voices text={sectionCopy.process.title} />
            </h2>
            <p className="lead mt-7 max-w-[27rem] text-ink-soft">
              <RichInline text={sectionCopy.process.description} />
            </p>
          </div>
          <ol className="road-steps">
            {processSteps.map((step, i) => (
              <li key={step.slug ?? i} className="road-step">
                <span className="road-number" aria-hidden>
                  {i + 1}
                </span>
                <div className="road-text">
                  <h3 className="display-3">{step.title}</h3>
                  <p className="mt-3 max-w-[23rem] text-[1.0625rem] leading-relaxed text-ink-soft">
                    <RichInline text={step.description} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="road-end">
            <Button asChild size="xl">
              <Link href={homeContent.processCta.href} data-magnet>
                {homeContent.processCta.label}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
