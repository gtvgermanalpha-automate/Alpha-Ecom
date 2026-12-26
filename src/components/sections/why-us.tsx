import Link from "next/link";

import { buttonLabels, contactHref, sectionCopy, whyUs } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/** Why choose Alpha: the reasons as the largest words of the section, each with its line beside it. */
export function WhyUs() {
  const { title, description } = sectionCopy.whyUs;
  return (
    <section id="why-us" className="scroll-mt-16 bg-wash py-[clamp(5rem,10vw,10rem)]">
      <Container size="wide">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
          <h2 className="display-1 max-w-[16ch]" data-m="lines">
            <Voices text={title} />
          </h2>
          <div>
            {description ? (
              <p className="lead text-ink-soft">
                <RichInline text={description} />
              </p>
            ) : null}
            <Button asChild size="xl" className="mt-8">
              <Link href={contactHref()} data-magnet>
                {buttonLabels.talkToUs}
              </Link>
            </Button>
          </div>
        </div>

        {whyUs.length ? (
          <ul className="mt-[clamp(3.5rem,8vw,9rem)]">
            {whyUs.map((reason, i) => (
              <li key={reason.slug ?? i} className="reason">
                <h3 className="reason-name" data-m="lines">
                  {reason.title}
                </h3>
                <p className="max-w-[34rem] text-lg leading-relaxed text-ink-soft">
                  <RichInline text={reason.description ?? ""} />
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
