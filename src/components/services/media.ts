import { categoryOf, type CategoryKey, type Marketplace } from "@/lib/content";
import { FILMS, type FilmSource } from "@/lib/films";

// The service's own photo: used for sharing and search data, and as a picture on store pages.
const IMAGES: Record<string, string> = {
  amazon: "/images/case-home.jpg",
  ebay: "/images/case-vintage.jpg",
  etsy: "/images/case-handmade.jpg",
  onbuy: "/images/case-warehouse.jpg",
  "tiktok-shop": "/images/case-beauty.jpg",
  shopify: "/images/case-tech.jpg",
  "automation-workflows": "/images/service-automation-workflows.jpg",
  "web-development": "/images/service-web-development.jpg",
  "ai-agents": "/images/service-ai-agents.jpg",
  "mobile-app-development": "/images/service-mobile-app-development.jpg",
  "custom-software": "/images/service-custom-software.jpg",
};
const AREA_IMAGES: Record<CategoryKey, string> = {
  ecommerce: "/images/case-tech.jpg",
  marketing: "/images/hero-marketing.jpg",
  software: "/images/hero-software.jpg",
};

const clip = (slug: string, poster = `/videos/posters/service-${slug}.jpg`): FilmSource => ({
  src: `/videos/service-${slug}.mp4`,
  poster,
});

/** The film that opens each service's page. */
const OPENING: Record<string, FilmSource> = {
  amazon: clip("amazon"),
  ebay: clip("ebay"),
  etsy: FILMS.photoReview,
  onbuy: clip("onbuy"),
  "tiktok-shop": clip("tiktok-shop"),
  shopify: clip("shopify"),
  "automation-workflows": clip("automation-workflows", IMAGES["automation-workflows"]),
  "web-development": clip("web-development", IMAGES["web-development"]),
  "ai-agents": clip("ai-agents", IMAGES["ai-agents"]),
  "mobile-app-development": clip("mobile-app-development", IMAGES["mobile-app-development"]),
  "custom-software": clip("custom-software", IMAGES["custom-software"]),
  "ecommerce-website-development": FILMS.wireframes,
  "seo-services": FILMS.analytics,
  "aeo-and-geo-services": FILMS.browsing,
  "social-media-marketing": FILMS.productShoot,
  "ppc-and-paid-social": FILMS.campaign,
  "seo-services-for-ecommerce": FILMS.photoReview,
  "seo-services-for-shopify": FILMS.rail,
  "seo-services-for-service-businesses": FILMS.designDesk,
  "seo-for-accountants": FILMS.dusk,
  "seo-for-lawyers": FILMS.interior,
  "seo-for-hvac-companies": FILMS.dusk,
  "seo-for-med-spas": FILMS.creator,
};
const AREA_OPENING: Record<CategoryKey, FilmSource> = {
  ecommerce: FILMS.shopping,
  marketing: FILMS.campaign,
  software: FILMS.wireframes,
};

/** The film further down the page, never the one at the top or beside its case study. */
const SECOND: Record<string, FilmSource> = {
  "seo-services": FILMS.browsing,
  "aeo-and-geo-services": FILMS.analytics,
  "social-media-marketing": FILMS.campaign,
  "ppc-and-paid-social": FILMS.productShoot,
  "seo-services-for-ecommerce": FILMS.productShoot,
  "seo-services-for-shopify": FILMS.shopping,
  "seo-services-for-service-businesses": FILMS.analytics,
  "seo-for-accountants": FILMS.analytics,
  "seo-for-lawyers": FILMS.browsing,
  "seo-for-hvac-companies": FILMS.designDesk,
  "seo-for-med-spas": FILMS.analytics,
  "automation-workflows": FILMS.developer,
  "web-development": FILMS.wireframes,
  "ai-agents": FILMS.developer,
  "mobile-app-development": FILMS.designDesk,
  "custom-software": FILMS.developer,
  "ecommerce-website-development": FILMS.designDesk,
  amazon: FILMS.productShoot,
  ebay: FILMS.shopping,
  etsy: FILMS.shopping,
  onbuy: FILMS.dusk,
  "tiktok-shop": FILMS.campaign,
  shopify: FILMS.productShoot,
};
const AREA_SECOND: Record<CategoryKey, FilmSource> = {
  ecommerce: FILMS.productShoot,
  marketing: FILMS.analytics,
  software: FILMS.designDesk,
};

// Every service was once saved with its area's shared clip. That is a leftover, not a choice.
const OLD_DEFAULTS = new Set([
  "/videos/hero-marketing.mp4",
  "/videos/hero-software.mp4",
  "/videos/hero-ecommerce-hd.mp4",
  "/videos/posters/hero-ecommerce-hd.jpg",
  ...Object.values(AREA_IMAGES),
]);
const chosen = (value?: string) => {
  const v = value?.trim() ?? "";
  return OLD_DEFAULTS.has(v) ? "" : v;
};

/** The pictures of a service page: what was chosen in the CMS first, then the built-in ones. */
export function serviceMedia(m: Marketplace) {
  const area = categoryOf(m);
  const image = m.heroImage?.trim() || IMAGES[m.slug] || AREA_IMAGES[area];
  const film = OPENING[m.slug] ?? AREA_OPENING[area];
  const second = SECOND[m.slug] ?? AREA_SECOND[area];

  const video = chosen(m.heroVideo);
  const still = chosen(m.heroPoster);
  const photo = chosen(m.heroImage);
  const ownPhoto = photo && photo !== IMAGES[m.slug] ? photo : "";

  let opening: FilmSource;
  if (video && video !== film.src) opening = { src: video, poster: still || image };
  // A photo uploaded without a film of its own is shown as a photo, not covered by ours.
  else if (!video && (still || ownPhoto)) opening = { src: "", poster: still || ownPhoto };
  else opening = { src: film.src, poster: still || film.poster };

  return {
    /** For search data and sharing. */
    image,
    video: opening.src,
    poster: opening.poster,
    second,
    /** A still to lay a screenshot on. */
    photo: area === "ecommerce" ? image : second.poster,
  };
}

export type ServiceMedia = ReturnType<typeof serviceMedia>;

/** A store's logo, or null while the service still has the dashboard's stand-in picture. */
export function storeLogo(m: Marketplace): string | null {
  const logo = m.logo?.trim();
  return logo && !logo.includes("placeholder") ? logo : null;
}
