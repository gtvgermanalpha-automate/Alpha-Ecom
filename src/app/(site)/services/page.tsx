import type { Metadata } from "next";

import { categories, seo, pageCopy } from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { PageHero } from "@/components/sections/page-hero";
import { AreaNav } from "@/components/sections/area-nav";
import { ServicesGrid } from "@/components/sections/services";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { FILMS } from "@/lib/films";
import { Sized } from "@/components/shared/sized";

const title = seo.services.title;
const description = seo.services.description;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: "/services" },
  ...shareMeta("/services", title, description),
};

// The page was once saved with the marketing area's shared clip; that is a leftover, not a choice.
const { video, poster, image } = pageCopy.services;
const film =
  !video || video === "/videos/hero-marketing.mp4" ? FILMS.productShoot : { src: video, poster: poster || image };

export default function ServicesPage() {
  return (
    <Sized page="services">
      <PageHero
        eyebrow={pageCopy.services.eyebrow}
        title={pageCopy.services.title}
        description={pageCopy.services.description}
        breadcrumbs={[{ label: "Services" }]}
        image={image}
        video={film.src}
        poster={film.poster}
      />
      <AreaNav areas={categories.filter((c) => c.services.length > 0).map(({ name, anchor }) => ({ name, anchor }))} />
      <ServicesGrid />
      <FAQ />
      <CTA
        title={pageCopy.services.ctaTitle || undefined}
        description={pageCopy.services.ctaDescription || undefined}
      />
    </Sized>
  );
}
