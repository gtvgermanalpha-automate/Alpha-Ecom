import { Footer } from "@/components/layout/footer";
import { FilmSwitch } from "@/components/film/film-switch";
import { Header } from "@/components/layout/header";
import { PageChange } from "@/components/layout/page-change";
import { marketplaces, navData, projects, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/** Colour each page opens on, so the menu over it is readable before scripts run. After that the menu reads it from the page itself. */
const day = ["Storefront", "Campaigns"];
const grounds: Record<string, "ink" | "stone"> = {
  "/": "stone",
  "/services": "ink",
  "/platforms": "ink",
  "/contact": "ink",
  "/portfolio": "ink",
  "/blog": "ink",
  "/privacy-policy": "stone",
  "/terms-and-conditions": "stone",
  ...Object.fromEntries(projects.map((p) => [`/portfolio/${p.slug}`, day.includes(p.visual) ? ("stone" as const) : ("ink" as const)])),
  ...Object.fromEntries(marketplaces.map((m) => [`/services/${m.slug}`, m.slug === "shopify" ? ("stone" as const) : ("ink" as const)])),
  ...Object.fromEntries(services.map((s) => [`/services/${s.slug}`, day.includes(s.visual) ? ("stone" as const) : ("ink" as const)])),
};

/** Public pages: header, footer and the structured data that describes the company. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { address } = siteConfig;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
      description: siteConfig.description,
      email: siteConfig.email,
      telephone: siteConfig.phone || undefined,
      foundingDate: String(siteConfig.foundedYear),
      address: address.street
        ? { "@type": "PostalAddress", streetAddress: address.street, addressLocality: address.city, addressCountry: address.countryCode }
        : undefined,
      sameAs: Object.values(siteConfig.social).filter(Boolean),
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  ];

  return (
    <>
      <a href="#main-content" className="btn btn-brand fixed left-4 top-3 z-[100] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <PageChange />
      <Header nav={navData} email={siteConfig.email} grounds={grounds} />
      <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <FilmSwitch />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
