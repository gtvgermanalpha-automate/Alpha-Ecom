import { buttonLabels, categories, sectionCopy, type CategoryKey } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AreaStage } from "@/components/home/area-stage";

// Used when an area has no clip of its own in the CMS.
const MEDIA: Record<CategoryKey, { video: string; poster: string }> = {
  ecommerce: { video: "/videos/hero-ecommerce-hd.mp4", poster: "/videos/posters/hero-ecommerce-hd.jpg" },
  marketing: { video: "/videos/hero-marketing.mp4", poster: "/images/hero-marketing.jpg" },
  software: { video: "/videos/hero-software.mp4", poster: "/images/hero-software.jpg" },
};

/** The services as one connected system. Texts and clips: Section headings > Service areas. */
export function ServiceAreas() {
  const areas = categories
    .filter((c) => c.services.length)
    .map((c) => ({
      key: c.key,
      name: c.name,
      title: c.heroTitle.trim() || c.name,
      text: c.heroText.trim() || c.description,
      href: c.href,
      video: c.heroVideo || MEDIA[c.key].video,
      poster: c.heroPoster || MEDIA[c.key].poster,
      services: c.services.map(({ slug, name }) => ({ slug, name })),
      logos: c.key === "ecommerce" ? c.services.flatMap((s) => (s.logo ? [{ name: s.name, logo: s.logo }] : [])) : [],
    }));
  return (
    <Section tone="white" id="services">
      <SectionHeading
        title={sectionCopy.services.title}
        description={sectionCopy.services.description}
        className="mb-[clamp(2.5rem,2rem+2vw,4.5rem)] max-w-[52rem]"
      />
      <AreaStage areas={areas} exploreLabel={buttonLabels.exploreArea} />
    </Section>
  );
}
