import Image from "next/image";
import Link from "next/link";

import { capabilities, sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { RevealGroup, RevealItem } from "@/components/shared/reveal";

// Photo per capability card, in the order the capabilities are listed in the CMS.
const IMAGES = [
  "/images/case-warehouse.jpg",
  "/images/insight-amazon.jpg",
  "/images/hero-marketing.jpg",
  "/images/service-ai-agents.jpg",
  "/images/service-web-development.jpg",
  "/images/service-automation-workflows.jpg",
];

/**
 * "What we handle": one cream card per capability — a photo with a label chip
 * in its corner and a short line underneath. Each card links to the matching
 * part of the What We Do page.
 */
export function SupportCards() {
  return (
    <section id="capabilities" className="scroll-mt-40 bg-white py-[clamp(3.5rem,2.5rem+4vw,6rem)]">
      <Container>
        <h2 className="display-3 max-w-xl text-navy">{sectionCopy.platformTabs.title}</h2>

        <RevealGroup as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
          {capabilities.map((cap, i) => (
            <RevealItem as="li" key={cap.key}>
              <Link
                href={`/what-we-do#${cap.key}`}
                className="group block h-full rounded-2xl bg-luster-50 p-2 ring-1 ring-luster-100 transition-[box-shadow,--tw-ring-color] duration-200 ease-out hover:ring-2 hover:ring-habanero"
              >
                <div className="frame relative aspect-[5/4] overflow-hidden rounded-xl">
                  <Image
                    src={IMAGES[i % IMAGES.length]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-navy-900/85 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                    {cap.label}
                  </span>
                </div>
                <p className="px-3 pb-4 pt-4 leading-relaxed text-navy/80">{cap.description}</p>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
