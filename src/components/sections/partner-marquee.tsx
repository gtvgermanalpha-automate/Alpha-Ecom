import { Container } from "@/components/shared/container";
import { EqualLogo } from "@/components/shared/equal-logo";
import { Marquee } from "@/components/shared/marquee";
import { marketplaces, platforms, sectionCopy } from "@/lib/content";

/**
 * Moving logo strip directly under the hero: the platforms we work on, drifting
 * slowly from right to left. Every logo is sized to cover the same area, so
 * wide wordmarks and square marks read as the same size.
 */
export function PartnerMarquee() {
  const logos = platforms.length ? platforms : marketplaces;
  // Two passes of the list per copy, so the strip is wider than a large screen.
  const run = [...logos, ...logos];
  return (
    <section className="border-b border-luster-100 bg-white py-9" aria-label={sectionCopy.marqueeLine}>
      <Container>
        <Marquee duration={36} itemClassName="gap-20 pr-20">
          {run.map((m, i) => (
            <span key={`${m.slug}-${i}`} className="grid h-16 w-44 shrink-0 place-items-center">
              <EqualLogo src={m.logo} alt={i < logos.length ? `${m.name} logo` : ""} area={3400} maxWidth={170} maxHeight={60} />
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
