import Image from "next/image";
import Link from "next/link";

import { footerColumns, footerContent } from "@/lib/content";
import { siteConfig, fullAddress, socialLinks } from "@/lib/site";
import { Container } from "@/components/shared/container";
import { LOGO } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/lib/icons";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer on-dark">
      {/* Final call to action, on pages without one of their own */}
      <div className="footer-strip">
        <Container size="wide" className="flex flex-col gap-10 py-[var(--sec)] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[52rem]">
            <h2 className="display-1">
              <Voices text={footerContent.stripTitle} />
            </h2>
            {footerContent.stripText ? <p className="lead mt-5 text-ink-soft">{footerContent.stripText}</p> : null}
          </div>
          <Button asChild size="xl" variant="cyan" className="self-start lg:self-auto">
            <Link href={footerContent.stripButton.href} data-magnet>
              {footerContent.stripButton.label}
            </Link>
          </Button>
        </Container>
      </div>

      <Container size="wide" className="pt-[var(--gap-l)]">
        <div className="grid gap-x-12 gap-y-14 border-t border-line pt-[var(--gap-m)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-[26rem] leading-relaxed text-ink-soft">
              <RichInline text={siteConfig.description} light />
            </p>
            <div className="mt-8 space-y-1.5 text-[1.125rem]">
              <a href={`mailto:${siteConfig.email}`} className="text-link break-all text-white">
                {siteConfig.email}
              </a>
              {siteConfig.phone.trim() ? (
                <a href={`tel:${siteConfig.phoneHref}`} className="block text-white">
                  {siteConfig.phone}
                </a>
              ) : null}
              {fullAddress ? <p className="pt-2 text-ink-soft">{fullAddress}</p> : null}
              {siteConfig.officeHours.trim() ? (
                <p className="pt-2 text-ink-soft">
                  {siteConfig.officeHours}, {siteConfig.timezone}
                </p>
              ) : null}
            </div>
            {/* Added, removed and ordered under Site settings > Social links in the dashboard. */}
            {socialLinks.length ? (
              <ul className="mt-6 flex flex-wrap gap-1" aria-label="Social media">
                {socialLinks.map((s) => (
                  <li key={s.platform + s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.platform}
                      className="-ml-3 mr-3 grid size-11 place-items-center text-ink-soft transition-colors hover:text-white"
                    >
                      <Icon name={s.icon} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <NewsletterForm heading={footerContent.newsletterHeading} />
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:col-span-8 lg:pl-[8%]">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="text-base font-medium leading-snug tracking-[-0.015em] text-white">{col.heading}</h2>
                <ul className="mt-4">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Sign-off: the logo with the company name, then the small print */}
        <div className="mt-[var(--gap-l)] flex flex-col gap-8 border-t border-line py-[var(--gap-s)] lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" aria-label={`${siteConfig.name} — home`} className="footer-sign">
            <Image src={LOGO.onDark} alt="" width={LOGO.width} height={LOGO.height} sizes="128px" />
            <span>{siteConfig.name}</span>
          </Link>
          <div className="text-[1rem] text-ink-soft lg:text-right">
            <ul className="flex flex-wrap items-center gap-x-7 lg:justify-end">
              <li>
                <Link href="/privacy-policy" className="footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="footer-link">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="footer-link">
                  Sitemap
                </a>
              </li>
            </ul>
            <p className="mt-2">
              © {siteConfig.foundedYear}–{year} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
