import type { Metadata } from "next";

import { home, seo, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Hero, type Slide } from "@/components/sections/hero";
import { PlatformBand, Positioning, Reviews, WorkFeature } from "@/components/sections/home-sections";
import { ServiceScenes } from "@/components/sections/service-scenes";
import { Sized } from "@/components/shared/sized";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  ...shareMeta("/"),
};

/** The studio picture behind each choice in the dashboard. An uploaded picture wins. */
const PICTURES: Record<string, Slide["picture"]> = { "Logo gate": "gate", Storefront: "shop", "Market stalls": "stalls", "Delivery van": "van", "Rising steps": "steps" };
const slides: Slide[] = [
  { title: home.title, text: home.subtitle, picture: "gate" },
  ...home.slides.map((s) => ({
    title: s.title,
    text: s.text,
    href: s.href,
    picture: (s.image ? (s.image as Slide["picture"]) : undefined) ?? PICTURES[s.picture] ?? "gate",
  })),
];

export default function HomePage() {
  return (
    <Sized page="home">
      <Hero slides={slides} />
      <Positioning />
      {/* Operations has its own page; it is not shown here or in the menu. */}
      <ServiceScenes services={services.filter((s) => s.visual !== "Dispatch")} />
      <PlatformBand />
      <WorkFeature />
      <Reviews />
      <CTA />
    </Sized>
  );
}
