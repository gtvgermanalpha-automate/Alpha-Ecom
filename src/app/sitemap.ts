import type { MetadataRoute } from "next";

import { insights, marketplaces, projects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const day = (value?: string) => {
    const time = Date.parse(value ?? "");
    return Number.isNaN(time) ? undefined : new Date(time);
  };
  const routes: { path: string; priority: number; lastModified?: Date }[] = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/portfolio", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/blog", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.3 },
    { path: "/terms-and-conditions", priority: 0.3 },
    // One entry per service page and per blog article, straight from the CMS.
    ...marketplaces.map((m) => ({ path: `/services/${m.slug}`, priority: 0.8 })),
    ...insights.filter((p) => p.slug).map((p) => ({ path: `/blog/${p.slug}`, priority: 0.6, lastModified: day(p.date) })),
    // One entry per case study page.
    ...projects.map((p) => ({ path: `/portfolio/${p.slug}`, priority: 0.6 })),
  ];

  return routes.map(({ path, priority, lastModified }) => ({
    url: `${siteConfig.url}${path}`,
    // Only where a real date is known; a made-up one teaches search engines to ignore them.
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: "monthly",
    priority,
  }));
}
