import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Branded SVG placeholders ship from /public; allow next/image to optimize them.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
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
      // Pages of the digital marketing site. Temporary, so they can come back.
      ...["seo-services", "seo-services-for-service-businesses", "seo-for-accountants", "seo-for-lawyers", "seo-for-hvac-companies", "seo-for-med-spas"].map(
        (slug) => ({ source: `/services/${slug}`, destination: "/services/seo-services-for-ecommerce", permanent: false })
      ),
      ...["social-media-marketing", "ppc-and-paid-social", "wordpress", "web-development", "automation-workflows", "ai-agents", "mobile-app-development", "custom-software", "ecommerce-website-development"].map(
        (slug) => ({ source: `/services/${slug}`, destination: "/services", permanent: false })
      ),
      { source: "/portfolio/:slug", destination: "/portfolio", permanent: false },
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
