import { siteConfig, socialLinks } from "@/lib/site";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/topbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { FilmSwitch } from "@/components/film/film-switch";
import { MOTION_FLAG } from "@/motion/flag";
import { SiteMotion } from "@/motion/site-motion";
import { Analytics } from "@/components/layout/analytics";
import { plainInline } from "@/lib/inline-text";
import { buttonLabels, contactHref, mainNav, navLabels } from "@/lib/content";
import { ORG_ID } from "@/lib/structured-data";

/** Header, footer and the Organization data around every public page, the 404 page included. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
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
    ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.url) } : {}),
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-glow"
      >
        Skip to content
      </a>
      {/* Runs before the bar is drawn, so a bar closed earlier in the visit never flashes. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("alpha-topbar-closed")==="1")document.documentElement.dataset.topbar="closed"}catch(e){}${MOTION_FLAG}`,
        }}
      />
      <TopBar />
      <Header
        nav={mainNav}
        contact={{ label: navLabels.contact, href: contactHref() }}
        consultation={buttonLabels.consultation}
        viewAllServices={buttonLabels.viewAllServices}
        email={siteConfig.email}
      />
      {/* overflow-x-clip: blocks that settle in from the side must not widen the page */}
      <main id="main-content" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
      <FilmSwitch />
      <SiteMotion />
      <WhatsAppButton />
      <Analytics gaId={(siteConfig as { gaMeasurementId?: string }).gaMeasurementId ?? ""} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
    </>
  );
}
