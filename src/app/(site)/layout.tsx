import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { navData, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/** Pages that open on a dark colour, so the menu over them turns white. */
const grounds: Record<string, "ink" | "volt"> = {
  "/": "ink",
  "/solutions": "ink",
  "/about": "volt",
  ...Object.fromEntries(services.filter((s) => s.visual === "Mapping").map((s) => [`/services/${s.slug}`, "ink" as const])),
  ...Object.fromEntries(services.filter((s) => s.visual === "Campaigns").map((s) => [`/services/${s.slug}`, "volt" as const])),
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
      <a href="#main-content" className="btn btn-volt fixed left-4 top-3 z-[100] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Header nav={navData} email={siteConfig.email} grounds={grounds} />
      <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
