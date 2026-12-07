import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Marquee } from "@/components/shared/marquee";
import { marketplaces, platforms, sectionCopy } from "@/lib/content";

/**
 * Platform strip under the hero: a quiet label on the left and the logos of
 * the marketplaces we work on, scrolling slowly on the right.
 */
export function PartnerMarquee() {
  const logos = platforms.length ? platforms : marketplaces;
  return (
    <section className="border-b border-aster-200 bg-white">
      <Container className="grid grid-cols-1 items-center gap-x-10 gap-y-6 py-9 lg:grid-cols-12">
        <p className="text-sm font-semibold leading-snug text-navy lg:col-span-3">{sectionCopy.marqueeLine}</p>
        <div className="min-w-0 lg:col-span-9">
          <Marquee itemClassName="gap-16 pr-16">
            {logos.map((m) => (
              <Image
                key={m.name}
                src={m.logo}
                alt={`${m.name} logo`}
                width={200}
                height={80}
                className="h-10 w-auto max-w-[9rem] shrink-0 object-contain"
              />
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}
