import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { GrowthVisual } from "@/components/visuals/growth-visual";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Closing call to action, in the reference's arrangement: a cream band, a
 * white rounded card on it, and inside the card one solid brand-colour block
 * with a short heading, two buttons and the growth illustration.
 */
export function CTA({
  title = sectionCopy.cta.title,
  description = sectionCopy.cta.description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-luster-50 py-10">
      <Container>
        <Reveal>
          <div className="rounded-3xl bg-surface p-3 ring-1 ring-luster-100 sm:p-9">
            <div className="edge-dark on-dark relative isolate grid items-center gap-8 overflow-hidden rounded-2xl bg-petrol-800 bg-[linear-gradient(60deg,#062836_0%,#0a4f5a_60%,#0f7f88_100%)] px-6 py-10 sm:px-10 lg:grid-cols-12 lg:py-12">
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(28,222,225,0.4)_0%,transparent_60%)] opacity-80"
                aria-hidden
              />
              <div className="lg:col-span-7">
                <h2 className="display-3 text-white">{title}</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-white/80">
                  <RichInline text={description} light />
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex h-14 items-center gap-3 key-light rounded-xl bg-white pl-5 pr-4 text-base font-medium text-midnight transition-[background-color,transform] duration-200 ease-out hover:bg-white/90 active:scale-[0.97]"
                  >
                    {sectionCopy.cta.buttonLabel}
                    <span className="arrow-badge bg-accent-fill text-white">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex h-14 items-center gap-2.5 glass-edge rounded-xl bg-petrol-900/60 px-5 text-base font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-petrol-900 active:scale-[0.97]"
                  >
                    <Mail className="size-4" aria-hidden /> {sectionCopy.cta.emailLabel}
                  </a>
                </div>
              </div>

              <div className="hidden lg:col-span-5 lg:block">
                <GrowthVisual className="-my-6 w-full" />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
