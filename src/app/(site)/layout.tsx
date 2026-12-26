import { siteConfig, socialLinks } from "@/lib/site";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/topbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { Analytics } from "@/components/layout/analytics";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { plainInline } from "@/lib/inline-text";

/** Public marketing chrome — header, footer, scroll progress, Organization JSON-LD. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: new URL("/alpha-logo-on-light.png", siteConfig.url).href,
    description: plainInline(siteConfig.description),
    email: siteConfig.email,
    ...(siteConfig.phone.trim() ? { telephone: siteConfig.phone } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      ...(siteConfig.phone.trim() ? { telephone: siteConfig.phone } : {}),
      availableLanguage: ["English"],
    },
    foundingDate: String(siteConfig.foundedYear),
    ...(siteConfig.address.street.trim() || siteConfig.address.city.trim()
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: siteConfig.address.street,
            addressLocality: siteConfig.address.city,
            addressCountry: siteConfig.address.countryCode,
          },
        }
      : {}),
    sameAs: socialLinks.map((s) => s.url),
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-glow"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <TopBar />
      <Header />
      {/* overflow-x-clip: slide-in reveals start off to the side and must not widen the page */}
      <main id="main-content" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <Analytics gaId={(siteConfig as { gaMeasurementId?: string }).gaMeasurementId ?? ""} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
    </>
  );
}
