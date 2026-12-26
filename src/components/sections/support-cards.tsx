import Image from "next/image";
import Link from "next/link";

import { CAPABILITY_IMAGES, capabilities, sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";

// The service area each capability belongs to; its card opens that group on the Services page.
const AREA_ANCHORS: Record<string, string> = {
  seo: "digital-marketing",
  "ai-search": "digital-marketing",
  "social-ads": "digital-marketing",
  "web-apps": "software-development",
  automation: "software-development",
  stores: "ecommerce",
  ads: "ecommerce",
};

/**
 * "What we handle": one cream card per capability — a photo with a label chip
 * in its corner and a short line underneath. Each card links to the matching
 * group on the Services page.
 */
export function SupportCards() {
  return (
    <section id="capabilities" className="scroll-mt-40 bg-background py-[clamp(3.5rem,2.5rem+4vw,6rem)]">
      <Container>
        <h2 className="display-3 max-w-xl text-navy">{sectionCopy.platformTabs.title}</h2>

        <RevealGroup as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {capabilities.map((cap, i) => (
            <RevealItem as="li" key={cap.key}>
              <Link
                href={AREA_ANCHORS[cap.key] ? `/services#${AREA_ANCHORS[cap.key]}` : "/services"}
                className="group block h-full card-navy card-lift rounded-2xl bg-surface p-2 ring-1 ring-luster-100 transition-[box-shadow,--tw-ring-color] duration-200 ease-out hover:ring-2 hover:ring-habanero"
              >
                <div className="frame relative aspect-[5/4] overflow-hidden rounded-xl">
                  <Image
                    src={CAPABILITY_IMAGES[i % CAPABILITY_IMAGES.length]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-petrol-900/85 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                    {cap.label}
                  </span>
                </div>
                <p className="px-3 pb-4 pt-4 leading-relaxed text-navy/80">
                  <RichInline text={cap.description} />
                </p>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
