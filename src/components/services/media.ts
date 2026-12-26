import { categoryOf, type CategoryKey, type Marketplace } from "@/lib/content";

// Per-service header photo (also the still frame behind the service's clip).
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
// Services without a photo of their own (new ones added in the CMS) use their area's.
const AREA_IMAGES: Record<CategoryKey, string> = {
  ecommerce: "/images/case-tech.jpg",
  marketing: "/images/hero-marketing.jpg",
  software: "/images/hero-software.jpg",
};

const CLIPS: Record<string, string> = {
  amazon: "/videos/service-amazon.mp4",
  ebay: "/videos/service-ebay.mp4",
  etsy: "/videos/service-etsy.mp4",
  onbuy: "/videos/service-onbuy.mp4",
  "tiktok-shop": "/videos/service-tiktok-shop.mp4",
  shopify: "/videos/service-shopify.mp4",
  "automation-workflows": "/videos/service-automation-workflows.mp4",
  "web-development": "/videos/service-web-development.mp4",
  "ai-agents": "/videos/service-ai-agents.mp4",
  "mobile-app-development": "/videos/service-mobile-app-development.mp4",
  "custom-software": "/videos/service-custom-software.mp4",
};
const AREA_CLIPS: Record<CategoryKey, string> = {
  ecommerce: "/videos/hero-ecommerce-hd.mp4",
  marketing: "/videos/hero-marketing.mp4",
  software: "/videos/hero-software.mp4",
};

// First frame of the marketplace clips, shown until the clip plays (the software
// services' photos above already are their clips' first frames).
const POSTERS: Record<string, string> = {
  amazon: "/videos/posters/service-amazon.jpg",
  ebay: "/videos/posters/service-ebay.jpg",
  etsy: "/videos/posters/service-etsy.jpg",
  onbuy: "/videos/posters/service-onbuy.jpg",
  "tiktok-shop": "/videos/posters/service-tiktok-shop.jpg",
  shopify: "/videos/posters/service-shopify.jpg",
};
// The area clips' first frames are the area photos, except the e-commerce one.
const AREA_POSTERS: Partial<Record<CategoryKey, string>> = {
  ecommerce: "/videos/posters/hero-ecommerce-hd.jpg",
};

/** The photo, clip and first frame of a service: its CMS fields, or the built-in ones. */
export function serviceMedia(m: Marketplace) {
  const area = categoryOf(m);
  const image = m.heroImage?.trim() || IMAGES[m.slug] || AREA_IMAGES[area];
  const video = m.heroVideo?.trim() || CLIPS[m.slug] || AREA_CLIPS[area];
  // A clip uploaded in the CMS without a first frame falls back to the photo.
  const builtIn = !m.heroVideo?.trim() || m.heroVideo.trim() === CLIPS[m.slug];
  const poster =
    m.heroPoster?.trim() ||
    (builtIn ? POSTERS[m.slug] || (CLIPS[m.slug] ? undefined : AREA_POSTERS[area]) : undefined) ||
    image;
  return {
    image,
    video,
    poster,
    /** False when the clip is the one every service of the area shares. */
    ownClip: video !== AREA_CLIPS[area],
  };
}

/** A store's logo, or null while the service still has the dashboard's stand-in picture. */
export function storeLogo(m: Marketplace): string | null {
  const logo = m.logo?.trim();
  return logo && !logo.includes("placeholder") ? logo : null;
}
