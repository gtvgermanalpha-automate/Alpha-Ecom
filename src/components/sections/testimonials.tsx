import Image from "next/image";
import { Star } from "lucide-react";

import { sectionCopy, testimonials } from "@/lib/content";
import { ReviewSlider } from "@/components/home/review-slider";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

/** Client reviews, exactly as entered in the CMS. Left off the page while there are none. */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <Section tone="luster" id="testimonials">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            title={sectionCopy.testimonials.title}
            description={sectionCopy.testimonials.description}
            titleClassName="is-compact"
          />
          {sectionCopy.testimonials.ratingLine ? (
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Image src="/google.png" alt="Google" width={92} height={30} className="h-7 w-auto object-contain" />
              <span className="flex gap-0.5 text-[#c98a00]" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4.5 fill-current" />
                ))}
              </span>
              <span className="font-semibold text-ink">{sectionCopy.testimonials.ratingLine}</span>
            </div>
          ) : null}
        </div>
        <div className="lg:col-span-8 lg:border-l lg:border-line-strong/60 lg:pl-16">
          <ReviewSlider reviews={testimonials} />
        </div>
      </div>
    </Section>
  );
}
