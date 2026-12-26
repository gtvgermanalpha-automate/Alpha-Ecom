import Image from "next/image";
import { Star } from "lucide-react";

import { sectionCopy, testimonials } from "@/lib/content";
import { ReviewSlider } from "@/components/home/review-slider";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";

/** Client reviews, exactly as entered in the CMS. Left off the page while there are none. */
export function Testimonials() {
  if (!testimonials.length) return null;
  const { title, description, ratingLine } = sectionCopy.testimonials;
  return (
    <section id="testimonials" className="bg-wash py-[clamp(5rem,10vw,10rem)]">
      <Container size="wide">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 border-b border-line-strong pb-7">
          <div>
            <h2 className="display-3">{title}</h2>
            <p className="mt-2 max-w-[34rem] text-ink-soft">
              <RichInline text={description} />
            </p>
          </div>
          {ratingLine ? (
            <div className="flex items-center gap-x-4">
              <Image src="/google.png" alt="Google" width={92} height={30} className="h-7 w-auto object-contain mix-blend-multiply brightness-105" />
              <span className="flex gap-0.5 text-[#b27a00]" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <span className="font-medium text-ink">{ratingLine}</span>
            </div>
          ) : null}
        </div>
        <ReviewSlider reviews={testimonials} />
      </Container>
    </section>
  );
}
