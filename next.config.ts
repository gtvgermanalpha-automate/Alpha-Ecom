import { readFileSync } from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

const readJson = (file: string): unknown => {
  try {
    return JSON.parse(readFileSync(path.join(process.cwd(), file), "utf8"));
  } catch {
    return null;
  }
};

const PATH = /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/;

/**
 * Redirects kept in the dashboard (src/content/redirects.json). One is added there when the
 * slug of a page changes, so the old address forwards to the new page.
 * Unsafe entries are skipped: the home page, and any address that is a live page again.
 */
function dashboardRedirects() {
  const list = readJson("src/content/redirects.json");
  if (!Array.isArray(list)) return [];
  const live = new Set<string>();
  for (const [file, prefix] of [
    ["src/content/marketplaces.json", "/services/"],
    ["src/content/services.json", "/services/"],
    ["src/content/case-studies.json", "/portfolio/"],
    ["src/content/insights.json", "/blog/"],
  ] as const) {
    const entries = readJson(file);
    if (Array.isArray(entries)) for (const e of entries) if (e?.slug) live.add(`${prefix}${e.slug}`);
  }
  return list
    .filter(
      (r): r is { from: string; to: string } =>
        typeof r?.from === "string" &&
        typeof r?.to === "string" &&
        PATH.test(r.from) &&
        PATH.test(r.to) &&
        r.from !== "/" &&
        r.from !== r.to &&
        !live.has(r.from)
    )
    .map((r) => ({ source: r.from, destination: r.to, permanent: true }));
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The styles are small (15 KB), so they travel inside the page instead of blocking it with a second request.
  experimental: { inlineCss: true },
  images: {
    // Branded SVG placeholders ship from /public; allow next/image to optimize them.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    qualities: [75, 78],
  },
  async redirects() {
    return [
      {
        // The old Vercel address permanently forwards to the custom domain.
        source: "/:path*",
        has: [{ type: "host", value: "alpha-ecom-two.vercel.app" }],
        destination: "https://www.alphadigitalsol.com/:path*",
        permanent: true,
      },
      {
        // Short address for the AEO & GEO page; the page itself lives with the other services.
        source: "/aeo-and-geo-services",
        destination: "/services/aeo-and-geo-services",
        permanent: true,
      },
      ...dashboardRedirects(),
      // Old page of the ecommerce site; its content now lives on two pages.
      { source: "/what-we-do", destination: "/services", permanent: false },
      // Pages of the digital marketing site, sent to the closest page here. Temporary, so they can come back.
      ...["seo-services", "seo-services-for-service-businesses", "seo-for-accountants", "seo-for-lawyers", "seo-for-hvac-companies", "seo-for-med-spas"].map(
        (slug) => ({ source: `/services/${slug}`, destination: "/services/seo-services-for-ecommerce", permanent: false })
      ),
      ...Object.entries({
        "web-development": "ecommerce-development",
        "ecommerce-website-development": "ecommerce-development",
        wordpress: "ecommerce-development",
        "mobile-app-development": "ecommerce-development",
        "automation-workflows": "automation-engineering",
        "ai-agents": "automation-engineering",
        "custom-software": "automation-engineering",
      }).map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}`, permanent: false })),
      ...["social-media-marketing", "ppc-and-paid-social"].map((slug) => ({ source: `/services/${slug}`, destination: "/services", permanent: false })),
      ...["manchester-accounting-firm-website-seo", "aesthetic-clinic-social-media", "brightline-tech"].map((slug) => ({ source: `/portfolio/${slug}`, destination: "/portfolio", permanent: false })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
