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
 * slug of a service or an article changes, so the old address forwards to the new page.
 * Unsafe entries are skipped: the home page, and any address that is a live page again.
 */
function dashboardRedirects() {
  const list = readJson("src/content/redirects.json");
  if (!Array.isArray(list)) return [];
  const live = new Set<string>();
  for (const [file, prefix] of [
    ["src/content/marketplaces.json", "/services/"],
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
  images: {
    // Branded SVG placeholders ship from /public; allow next/image to optimize them.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    // 75 is the default; 20 is the tiny blurred backdrop behind article covers.
    qualities: [20, 75],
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
        // The old "What we do" page; the menu of that name now opens the Services page.
        source: "/what-we-do",
        destination: "/services",
        permanent: true,
      },
      {
        // Short address for the AEO & GEO page; the page itself lives with the other services.
        source: "/aeo-and-geo-services",
        destination: "/services/aeo-and-geo-services",
        permanent: true,
      },
      ...dashboardRedirects(),
    ];
  },
  async headers() {
    const cache = (value: string) => [{ key: "Cache-Control", value }];
    return [
      // Uploads from the dashboard get a new name each time, so a browser may keep them for good.
      { source: "/uploads/:path*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/videos/:path*", headers: cache("public, max-age=2592000, stale-while-revalidate=86400") },
      { source: "/images/:path*", headers: cache("public, max-age=604800, stale-while-revalidate=86400") },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // The site never asks for these, so turn them off outright.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
