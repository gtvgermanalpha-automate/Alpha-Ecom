import { marketplaces, serviceOf, type Marketplace, type Project } from "@/lib/content";

/** Case study services and article topics, as named in the dashboard -> the page of that service. */
const SERVICE_PAGE: Record<string, string> = {
  seo: "seo-services",
  "aeo & geo": "aeo-and-geo-services",
  "aeo and geo": "aeo-and-geo-services",
  "ecommerce seo": "seo-services-for-ecommerce",
  "social media marketing": "social-media-marketing",
  "ppc & paid social": "ppc-and-paid-social",
  "website design & development": "web-development",
  "ai & automation": "automation-workflows",
};

/** The service page for a topic, or undefined when there is none (it may have been removed in the dashboard). */
export function serviceForTopic(topic?: string): Marketplace | undefined {
  const name = topic?.trim().toLowerCase();
  if (!name) return undefined;
  return marketplaces.find((m) => m.slug === SERVICE_PAGE[name] || m.name.toLowerCase() === name);
}

/** E-commerce projects lead to the platform they ran on. */
export const serviceForProject = (p: Project) => serviceForTopic(serviceOf(p)) ?? serviceForTopic(p.category);
