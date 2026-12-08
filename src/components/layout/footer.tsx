import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { footerColumns, offices, footerContent } from "@/lib/content";
import { siteConfig, fullAddress } from "@/lib/site";
import { Container } from "@/components/shared/container";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Button } from "@/components/ui/button";
import { Icon } from "@/lib/icons";

const socials = [
  { key: "linkedin", href: siteConfig.social.linkedin, label: "LinkedIn" },
  { key: "twitter", href: siteConfig.social.twitter, label: "Twitter / X" },
  { key: "instagram", href: siteConfig.social.instagram, label: "Instagram" },
  { key: "facebook", href: siteConfig.social.facebook, label: "Facebook" },
  { key: "youtube", href: siteConfig.social.youtube, label: "YouTube" },
];

const footerLink =
  "text-[0.95rem] text-white/65 transition-colors duration-200 hover:text-white focus-visible:text-white";

export function Footer() {
  const year = 2026;

  return (
    <footer className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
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
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-white/65">{siteConfig.description}</p>
            <NewsletterForm />
          </div>

          {/* Link columns: a full-width row under the intro and contact details */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-white/10 md:grid-cols-4 lg:order-3 lg:col-span-12 lg:border-t lg:pt-12">
            {footerColumns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{col.heading}</h3>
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contact</h3>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={`${footerLink} flex items-start gap-3`}>
                  <Mail className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phoneHref}`} className={`${footerLink} flex items-start gap-3`}>
                  <Phone className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/65">
                <MapPin className="mt-1 size-4 shrink-0 text-habanero" aria-hidden />
                <span>
                  <span className="block text-white">Head office</span>
                  {fullAddress}
                  <span className="mt-1 block text-sm text-white/50">
                    {siteConfig.officeHours} · {siteConfig.timezone}
                  </span>
                </span>
              </li>
            </ul>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-lg border border-white/15 text-white/75 transition-colors duration-200 hover:border-white hover:bg-white hover:text-navy"
                  >
                    <Icon name={s.key} className="size-4.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul
          className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-white/10 pt-8"
          aria-label="Serving brands in"
        >
          <li className="mr-2 text-sm font-semibold text-white">Serving brands in</li>
          {offices.map((office) => (
            <li
              key={office.country}
              className="flex items-center gap-2 rounded-lg border border-white/15 px-3.5 py-2 text-sm font-medium text-white/80"
            >
              <span className="text-lg leading-none" aria-hidden>
                {office.flag}
              </span>
              {office.country}
            </li>
          ))}
        </ul>
      </Container>

      {/* The brand wordmark, large and in its own colours. The small "DIGITAL SOLUTIONS"
          line is navy in the artwork, so a white copy of just that strip sits on top. */}
      <Container className="pb-10 pt-2">
        <Link href="/" aria-label={`${siteConfig.name} — home`} className="relative mx-auto block w-full max-w-3xl">
          <Image
            src="/alpha-logo-wordmark.png"
            alt={siteConfig.legalName}
            width={600}
            height={219}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="h-auto w-full"
          />
          <Image
            src="/alpha-logo-wordmark.png"
            alt=""
            aria-hidden
            width={600}
            height={219}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="absolute inset-0 h-auto w-full brightness-0 invert [clip-path:inset(89.5%_1%_0_38.5%)]"
          />
        </Link>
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
