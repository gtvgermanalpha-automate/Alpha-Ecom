import Link from "next/link";

import { footerContent, offices } from "@/lib/content";
import { fullAddress, siteConfig } from "@/lib/site";
import { Icon } from "@/lib/icons";
import { AlphaMark } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";

const socials = [
  { key: "linkedin", href: siteConfig.social.linkedin, label: "LinkedIn" },
  { key: "twitter", href: siteConfig.social.twitter, label: "X" },
  { key: "instagram", href: siteConfig.social.instagram, label: "Instagram" },
  { key: "facebook", href: siteConfig.social.facebook, label: "Facebook" },
  { key: "youtube", href: siteConfig.social.youtube, label: "YouTube" },
].filter((s) => s.href);

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap pb-8 pt-16 lg:pt-24">
        <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <AlphaMark className="h-11 w-auto translate-y-[0.68rem] text-order" />
              <span className="text-2xl font-[540] tracking-[-0.03em]">E-Commerce</span>
            </div>
            <p className="t-body mt-8 max-w-[44ch] text-body-dark">{siteConfig.description}</p>
            <div className="mt-9"><NewsletterForm heading={footerContent.newsletterHeading} /></div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-11 sm:grid-cols-3 lg:col-span-7 lg:pl-8">
            {footerContent.columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="t-small tracking-normal text-body-dark">{col.heading}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link prefetch={false} href={link.href} className="inline-block py-1 decoration-order decoration-2 underline-offset-[6px] hover:underline">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <dl className="t-small mt-16 grid gap-x-12 gap-y-7 border-t border-ink-line pt-8 sm:grid-cols-3 lg:mt-24">
          <div>
            <dt className="text-body-dark">Email</dt>
            <dd className="mt-1"><a href={`mailto:${siteConfig.email}`} className="wire">{siteConfig.email}</a></dd>
            {siteConfig.phone ? <dd className="mt-1"><a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></dd> : null}
          </div>
          <div>
            <dt className="text-body-dark">Office hours</dt>
            <dd className="mt-1">{siteConfig.officeHours}, {siteConfig.timezone}</dd>
          </div>
          <div>
            <dt className="text-body-dark">{fullAddress ? "Head office" : "Working with sellers in"}</dt>
            <dd className="mt-1">{fullAddress || offices.map((o) => o.country).join(", ")}</dd>
          </div>
        </dl>

        <div className="t-note mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-body-dark">
          <p className="mr-auto">© {siteConfig.foundedYear}–2026 {siteConfig.legalName}</p>
          {socials.map((s) => (
            <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:text-white"><Icon name={s.key} className="size-5" /></a>
          ))}
          <Link prefetch={false} href="/privacy-policy" className="py-1 hover:text-white">Privacy Policy</Link>
          <Link prefetch={false} href="/terms-and-conditions" className="py-1 hover:text-white">Terms &amp; Conditions</Link>
          <a href="/sitemap.xml" className="py-1 hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
