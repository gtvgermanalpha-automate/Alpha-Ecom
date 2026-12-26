import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { footerColumns, footerContent } from "@/lib/content";
import { siteConfig, fullAddress, socialLinks } from "@/lib/site";
import { Container } from "@/components/shared/container";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/lib/icons";
import { LogoFull } from "@/components/layout/logo";
import { RichInline } from "@/components/shared/rich-text";

const footerLink =
  "inline-flex min-h-8 items-center text-[0.95rem] leading-snug text-white/75 transition-colors duration-200 hover:text-white focus-visible:text-white";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-ground on-dark relative isolate overflow-hidden text-white">
      {/* Hairline in the brand gradient along the top edge */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#0a5e67_20%,#1cdee1_55%,transparent)]" aria-hidden />
      {/* Final call to action */}
      <div className="footer-strip border-b border-white/10">
        <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div className="max-w-3xl">
            <h2 className="display-2 text-white">{footerContent.stripTitle}</h2>
            {footerContent.stripText ? (
              <p className="lead mt-4 text-white/70">{footerContent.stripText}</p>
            ) : null}
          </div>
          <Button asChild size="xl" variant="cyan" className="shrink-0 self-start lg:self-auto">
            <Link href={footerContent.stripButton.href}>
              {footerContent.stripButton.label}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </Container>
      </div>

      {/* Navigation */}
      <Container className="py-14 lg:py-20">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* The full logo: the mark with the company name, above the links */}
            <LogoFull />
            <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-white/75">
              <RichInline text={siteConfig.description} light />
            </p>
            <NewsletterForm heading={footerContent.newsletterHeading} />
          </div>

          {/* Link columns: a full-width row under the intro and contact details */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-white/10 md:grid-cols-4 lg:order-3 lg:col-span-12 lg:border-t lg:pt-12">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="text-base font-semibold tracking-tight text-white">{col.heading}</h2>
                <ul className="mt-3 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={footerLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="lg:order-2 lg:col-span-4 lg:col-start-9">
            <h2 className="text-base font-semibold tracking-tight text-white">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={`${footerLink} flex items-start gap-3`}>
                  <Mail className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              {siteConfig.phone.trim() ? (
                <li>
                  <a href={`tel:${siteConfig.phoneHref}`} className={`${footerLink} flex items-start gap-3`}>
                    <Phone className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                    {siteConfig.phone}
                  </a>
                </li>
              ) : null}
              {fullAddress || siteConfig.officeHours.trim() ? (
                <li className="flex items-start gap-3 text-white/75">
                  {fullAddress ? (
                    <MapPin className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                  ) : (
                    <Clock className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                  )}
                  <span>
                    {fullAddress ? (
                      <>
                        <span className="block text-white">Head office</span>
                        {fullAddress}
                      </>
                    ) : null}
                    {siteConfig.officeHours.trim() ? (
                      <span className={fullAddress ? "mt-1 block text-sm text-white/70" : "block"}>
                        {siteConfig.officeHours}, {siteConfig.timezone}
                      </span>
                    ) : null}
                  </span>
                </li>
              ) : null}
            </ul>

            {/* Added, removed and ordered under Site settings > Social links in the dashboard. */}
            {socialLinks.length ? (
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social media">
              {socialLinks.map((s) => (
                <li key={s.platform + s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform}
                    className="grid size-10 place-items-center rounded-lg border border-white/15 text-white/75 transition-colors duration-200 hover:border-[#0a5e67] hover:bg-(image:--accent-fill) hover:text-white"
                  >
                    <Icon name={s.icon} className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
            ) : null}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 text-sm text-white/70 sm:flex-row sm:items-center">
          <p>
            © {siteConfig.foundedYear}–{year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="inline-flex min-h-6 items-center gap-1 transition-colors hover:text-white">
                Sitemap <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
