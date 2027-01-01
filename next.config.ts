import type { NextConfig } from "next";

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
      // Old page of the ecommerce site; its content now lives on two pages.
      { source: "/what-we-do", destination: "/services", permanent: false },
      // Pages of the digital marketing site, sent to the closest page here. Temporary, so they can come back.
      ...["seo-services", "seo-services-for-service-businesses", "seo-for-accountants", "seo-for-lawyers", "seo-for-hvac-companies", "seo-for-med-spas"].map(
        (slug) => ({ source: `/services/${slug}`, destination: "/services/seo-services-for-ecommerce", permanent: false })
      ),
      ...Object.entries({
        "social-media-marketing": "performance-marketing",
        "ppc-and-paid-social": "performance-marketing",
        "web-development": "ecommerce-development",
        "ecommerce-website-development": "ecommerce-development",
        wordpress: "ecommerce-development",
        "mobile-app-development": "ecommerce-development",
        "automation-workflows": "automation-engineering",
        "ai-agents": "automation-engineering",
        "custom-software": "automation-engineering",
      }).map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}`, permanent: false })),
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
