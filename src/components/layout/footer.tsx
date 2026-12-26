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
  "text-[0.95rem] text-white/65 transition-colors duration-200 hover:text-white focus-visible:text-white";

export function Footer() {
  const year = 2026;

  return (
    <footer className="footer-ground on-dark relative isolate overflow-hidden text-white">
      {/* Hairline in the brand gradient along the top edge */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#0a5e67_20%,#1cdee1_55%,transparent)]" aria-hidden />
      {/* Final call to action */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col gap-8 py-14 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div className="max-w-3xl">
            <h2 className="display-2 text-white">{footerContent.stripTitle}</h2>
            {footerContent.stripText ? (
              <p className="lead mt-4 text-white/70">{footerContent.stripText}</p>
            ) : null}
          </div>
          <Button asChild size="xl" className="shrink-0 self-start lg:self-auto">
            <Link href={footerContent.stripButton.href}>
              {footerContent.stripButton.label}
              <span className="arrow-badge bg-white/20">
                <ArrowRight className="size-3.5" />
              </span>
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
            <p className="mt-7 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
              <RichInline text={siteConfig.description} light />
            </p>
            <NewsletterForm />
          </div>

          {/* Link columns: a full-width row under the intro and contact details */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-white/10 md:grid-cols-4 lg:order-3 lg:col-span-12 lg:border-t lg:pt-12">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h3 className="tone-accent-dark self-start text-xs font-semibold uppercase tracking-[0.16em]">{col.heading}</h3>
                <ul className="mt-5 space-y-3">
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
            <h3 className="tone-accent-dark inline-block text-xs font-semibold uppercase tracking-[0.16em]">Contact</h3>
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
                <li className="flex items-start gap-3 text-white/65">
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
                      <span className={fullAddress ? "mt-1 block text-sm text-white/50" : "block"}>
                        {siteConfig.officeHours} · {siteConfig.timezone}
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

      {/* Oversized brand line: a quiet watermark closing the page */}
      <Container aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.14em] whitespace-nowrap text-center font-display text-[clamp(2.75rem,10.2vw,8.75rem)] font-bold leading-none tracking-[-0.045em]">
          <span className="bg-[linear-gradient(90deg,rgba(255,255,255,0.09)_0%,rgba(28,222,225,0.26)_60%,rgba(28,222,225,0.1)_100%)] bg-clip-text text-transparent">
            Alpha Digital
          </span>
        </p>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-start justify-between gap-4 py-6 text-sm text-white/55 sm:flex-row sm:items-center">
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
              <a href="/sitemap.xml" className="inline-flex items-center gap-1 transition-colors hover:text-white">
                Sitemap <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
