import { marketplaces, serviceOf, type Marketplace, type Project } from "@/lib/content";

/** Case study services and article topics, as named in the dashboard -> the page of that service. */
const SERVICE_PAGE: Record<string, string> = {
  seo: "seo-services",
  "aeo & geo": "aeo-and-geo-services",
  "aeo and geo": "aeo-and-geo-services",
  "social media marketing": "social-media-marketing",
  "ppc & paid social": "ppc-and-paid-social",
  "website design & development": "web-development",
};

/** The service page for a topic, or undefined when there is none (it may have been removed in the dashboard). */
export function serviceForTopic(topic?: string): Marketplace | undefined {
  const name = topic?.trim().toLowerCase();
  if (!name) return undefined;
  return marketplaces.find((m) => m.slug === SERVICE_PAGE[name] || m.name.toLowerCase() === name);
}

/** A project leads to its service, or to the platform it was built on. */
export const serviceForProject = (p: Project) => serviceForTopic(serviceOf(p)) ?? serviceForTopic(p.category);
