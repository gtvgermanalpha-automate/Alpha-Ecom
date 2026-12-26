import { siteConfig } from "@/lib/site";
import { categories, categoryOf, type Marketplace } from "@/lib/content";
import { plainInline } from "@/lib/inline-text";

/** One id for the company, so every block of page data points at the same organisation. */
export const ORG_ID = `${siteConfig.url}/#organization`;

export const absolute = (path: string) => new URL(path, siteConfig.url).href;

/** The site itself (home page). */
export const websiteData = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
});

/** What a service page offers, from the fields shown on that page. */
export const serviceData = (m: Marketplace, image?: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: m.name,
  description: plainInline(m.description),
  url: absolute(`/services/${m.slug}`),
  serviceType: categories.find((c) => c.key === categoryOf(m))?.name,
  ...(image ? { image: absolute(image) } : {}),
  provider: { "@id": ORG_ID },
});
