import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { aboutContent } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/shared/reveal";
import { RibbonArt } from "@/components/visuals/ribbon-art";
import { WordReveal } from "@/components/shared/word-reveal";

/**
 * About statement on cream: a large centred headline whose opening words take
 * the brand accent, one button, then a strip of alternating ribbon and photo
 * tiles that runs to the edges of the page.
 */
export function HomeAbout() {
  // Accent the first three words of the title, like the reference's two-tone statements.
  const words = aboutContent.title.trim().split(/\s+/);
  const lead = words.slice(0, 3).join(" ");
  const rest = words.slice(3).join(" ");

  const tiles: ({ ribbon: number } | { photo: string })[] = [
    { ribbon: 1 },
    { photo: aboutContent.image },
    { ribbon: 4 },
    { photo: "/images/case-warehouse.jpg" },
    { ribbon: 2 },
  ];

  return (
    <section className="overflow-hidden bg-luster-50 pt-[clamp(4rem,3rem+5vw,7.5rem)]">
      <Container className="text-center">
        <Reveal>
          <h2 className="display-2 mx-auto max-w-4xl text-navy">
            <WordReveal parts={[{ text: lead, accent: true }, { text: rest }]} />
          </h2>
          <p className="lead mx-auto mt-6 max-w-2xl text-muted-foreground">{aboutContent.paragraphs[0]}</p>
          <Link
            href={aboutContent.cta.href}
            className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-lg bg-habanero pl-5 pr-3 text-[0.95rem] font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-habanero-600 active:scale-[0.97]"
          >
            {aboutContent.cta.label}
            <span className="arrow-badge bg-white text-habanero-600">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </Reveal>
      </Container>

      {/* Tile strip, wider than the page so the outer tiles are cropped by the edges */}
      <RevealGroup
        as="ul"
        className="mx-auto mt-14 flex w-[130%] max-w-none -translate-x-[11.5%] justify-center gap-3 sm:mt-16 sm:gap-4"
        stagger={0.06}
      >
        {tiles.map((tile, i) => (
          <RevealItem as="li" key={i} className="aspect-[4/3] min-w-0 flex-1">
            <div className="relative size-full overflow-hidden rounded-t-2xl">
              {"ribbon" in tile ? (
                <RibbonArt variant={tile.ribbon} animated />
              ) : (
                <Image
                  src={tile.photo}
                  alt={i === 1 ? aboutContent.imageAlt : ""}
                  fill
                  sizes="(min-width: 1024px) 26vw, 40vw"
                  className="object-cover"
                />
              )}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
