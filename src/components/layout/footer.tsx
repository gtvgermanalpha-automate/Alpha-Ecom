import "@/styles/company.css";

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
      <div className="wrap pb-10 pt-[clamp(4rem,8vw,7.5rem)]">
        <NewsletterForm heading={footerContent.newsletterHeading} />

        <div className="mt-[clamp(3.5rem,7vw,6.5rem)] grid gap-x-12 gap-y-12 border-t border-ink-line pt-12 lg:grid-cols-12 lg:pt-16">
          <div className="lg:col-span-5">
            <a href={`mailto:${siteConfig.email}`} className="wire font-display text-[clamp(1.375rem,2.2vw,2rem)] !font-[500] tracking-[-0.03em]">{siteConfig.email}</a>
            {siteConfig.phone ? <p className="mt-3"><a href={`tel:${siteConfig.phoneHref}`} className="wire text-[1.25rem]">{siteConfig.phone}</a></p> : null}
            <dl className="t-body mt-9 grid max-w-md gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <dt className="t-small text-body-dark">Office hours</dt>
                <dd className="mt-1">{siteConfig.officeHours}, {siteConfig.timezone}</dd>
              </div>
              <div>
                <dt className="t-small text-body-dark">{fullAddress ? "Head office" : "Working with sellers in"}</dt>
                <dd className="mt-1">{fullAddress || offices.map((o) => o.country).join(", ")}</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-11 sm:grid-cols-3 lg:col-span-7">
            {footerContent.columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="t-small !font-sans !font-normal tracking-normal text-body-dark">{col.heading}</h2>
                <ul className="mt-3 space-y-0.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link prefetch={false} href={link.href} className="foot-link inline-block py-1.5 text-[1.125rem] font-[500] leading-snug tracking-[-0.012em]">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-[clamp(3.5rem,7vw,6.5rem)] grid items-end gap-x-12 gap-y-8 border-t border-ink-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link href="/" prefetch={false} aria-label={`${siteConfig.name}, home`} className="inline-flex items-baseline gap-3">
              <AlphaMark className="h-12 w-auto translate-y-[0.74rem] text-flame" />
              <span className="font-display text-[1.75rem] font-[500] tracking-[-0.03em]">E-Commerce</span>
            </Link>
            <p className="t-small mt-7 max-w-[52ch] text-body-dark">{siteConfig.description}</p>
          </div>
          <div className="t-small flex flex-wrap items-center gap-x-6 gap-y-2 text-body-dark lg:col-span-5 lg:justify-end">
            {socials.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full bg-ink-2 text-white transition-colors hover:bg-flame hover:text-ink"><Icon name={s.key} className="size-5" /></a>
            ))}
            <Link prefetch={false} href="/privacy-policy" className="py-1 hover:text-white">Privacy Policy</Link>
            <Link prefetch={false} href="/terms-and-conditions" className="py-1 hover:text-white">Terms &amp; Conditions</Link>
            <a href="/sitemap.xml" className="py-1 hover:text-white">Sitemap</a>
            <p className="basis-full lg:text-right">© {siteConfig.foundedYear}–2026 {siteConfig.legalName}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
