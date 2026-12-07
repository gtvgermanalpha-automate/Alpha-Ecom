import { Container } from "@/components/shared/container";
import { Clip } from "@/components/shared/clip";
import { Reveal } from "@/components/shared/reveal";

/**
 * Wide clip under the section switcher, as on the reference: full column
 * width, 2:1, with a single round play / pause button in the centre.
 */
export function HomeShowcase() {
  return (
    <section className="bg-white pb-[clamp(2.5rem,2rem+3vw,5rem)] pt-4">
      <Container>
        <Reveal>
          <Clip
            src="/videos/home-showcase.mp4"
            poster="/images/case-warehouse.jpg"
            label="Two people packing an order into a box"
            className="aspect-[2/1] w-full rounded-3xl"
          />
        </Reveal>
      </Container>
    </section>
  );
}
