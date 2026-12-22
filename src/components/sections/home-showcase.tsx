import { homeContent } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Clip } from "@/components/shared/clip";
import { Reveal } from "@/components/shared/reveal";

/**
 * Wide clip under the section switcher, as on the reference: full column
 * width, 2:1, with a single round play / pause button in the centre.
 */
export function HomeShowcase() {
  return (
    <section className="bg-background pb-[clamp(2.5rem,2rem+3vw,5rem)] pt-4">
      <Container>
        <Reveal>
          <Clip
            src={homeContent.showcaseVideo || "/videos/home-showcase-hd.mp4"}
            poster={homeContent.showcasePoster || "/videos/posters/home-showcase-hd.jpg"}
            label={homeContent.showcaseLabel}
            className="frame aspect-[2/1] w-full rounded-3xl shadow-[0_30px_60px_-40px_rgba(17,17,68,0.45)]"
          />
        </Reveal>
      </Container>
    </section>
  );
}
