import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { aboutContent } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Marquee } from "@/components/shared/marquee";
import { RibbonArt } from "@/components/visuals/ribbon-art";
import { WordReveal } from "@/components/shared/word-reveal";
import { RichInline } from "@/components/shared/rich-text";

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
    { photo: "/images/case-home.jpg" },
  ];

  return (
    <section className="overflow-hidden bg-luster-50 pt-[clamp(4rem,3rem+5vw,7.5rem)]">
      <Container className="text-center">
        <Reveal>
          <h2 className="display-2 mx-auto max-w-4xl text-navy">
            <WordReveal parts={[{ text: lead, accent: true }, { text: rest }]} />
          </h2>
          <p className="lead mx-auto mt-6 max-w-2xl text-muted-foreground">
            <RichInline text={aboutContent.paragraphs[0] ?? ""} />
          </p>
          <Link
            href={aboutContent.cta.href}
            className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-lg bg-accent-fill pl-5 pr-3 text-[0.95rem] font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-habanero-700 active:scale-[0.97]"
          >
            {aboutContent.cta.label}
            <span className="arrow-badge bg-white text-midnight">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </Reveal>
      </Container>

      {/* Tile strip: drifts sideways on its own, edge to edge, and pauses under the pointer */}
      <Marquee fade={false} duration={26} className="mt-14 sm:mt-16" itemClassName="gap-3 pr-3 sm:gap-4 sm:pr-4">
        {tiles.map((tile, i) => (
          <div
            key={i}
            className="frame relative aspect-[4/3] w-[clamp(15rem,11rem+18vw,26rem)] shrink-0 overflow-hidden rounded-t-2xl"
          >
            {"ribbon" in tile ? (
              <RibbonArt variant={tile.ribbon} />
            ) : (
              <Image src={tile.photo} alt="" fill sizes="(min-width: 1024px) 26rem, 60vw" className="object-cover" />
            )}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
