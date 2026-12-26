import type { Metadata } from "next";
import { Mail, Phone, Clock, Check, MapPin } from "lucide-react";

import { budgetOptions, interestOptions, marketplaces, navLabels, pageCopy, seo, sourceOptions } from "@/lib/content";
import { siteConfig, fullAddress } from "@/lib/site";
import { pageTitle, shareMeta } from "@/lib/og";
import { Container } from "@/components/shared/container";
import { PageHero } from "@/components/sections/page-hero";
import { Awards } from "@/components/sections/awards";
import { FAQ } from "@/components/sections/faq";
import { ContactForm } from "@/components/forms/contact-form";
import { Sized } from "@/components/shared/sized";
import { RichInline } from "@/components/shared/rich-text";

const title = seo.contact.title;
const description = seo.contact.description;

export const metadata: Metadata = {
  title: pageTitle(title),
  description,
  alternates: { canonical: "/contact" },
  ...shareMeta("/contact", title, description),
};

// Wording of the consultation card and the contact cards, edited under "Page banners" in the CMS.
const copy = pageCopy.contactContent;

const contactMethods = [
  {
    icon: Mail,
    label: copy.emailLabel,
    value: siteConfig.email,
    hint: copy.emailHint,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: copy.phoneLabel,
    value: siteConfig.phone.trim(),
    hint: copy.phoneHint,
    href: `tel:${siteConfig.phoneHref}`,
  },
  {
    icon: Clock,
    label: copy.hoursLabel,
    value: siteConfig.officeHours,
    hint: siteConfig.timezone,
    href: undefined,
  },
  {
    icon: MapPin,
    label: copy.officeLabel,
    value: fullAddress,
    hint: copy.officeHint,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
    external: true,
  },
  // A method with no value (no phone or address set in the dashboard) is left out.
].filter((method) => method.value);

export default function ContactPage() {
  return (
    <Sized page="contact">
      <PageHero
        eyebrow={pageCopy.contact.eyebrow}
        title={pageCopy.contact.title}
        description={pageCopy.contact.description}
        breadcrumbs={[{ label: navLabels.contact }]}
        image={pageCopy.contact.image}
        video={pageCopy.contact.video || undefined}
        poster={pageCopy.contact.poster || undefined}
        layout="plain"
        cta={null}
      />

      {/* The form comes first in the page, so on a phone it is the first thing under the banner. */}
      <section id="enquiry" className="scroll-mt-20 bg-background py-[clamp(2.5rem,2rem+4vw,6rem)]">
        <Container className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="relative lg:order-2 lg:col-span-7">
            <ContactForm
              email={siteConfig.email}
              interestOptions={interestOptions}
              budgetOptions={budgetOptions}
              sourceOptions={sourceOptions}
              services={marketplaces.map(({ slug, name }) => ({ slug, name }))}
            />
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="display-3">{copy.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              <RichInline text={copy.text} />
            </p>
            <ul className="mt-7 space-y-4">
              {copy.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3.5 leading-relaxed text-ink">
                  <Check className="mt-1 size-4 shrink-0 text-accent-ink" strokeWidth={3} aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <dl className="mt-10 border-t border-line">
              {contactMethods.map((method) => (
                <div key={method.label} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-4 border-b border-line py-5">
                  <method.icon className="mt-0.5 size-5 text-accent-ink" aria-hidden />
                  <div>
                    <dt className="text-sm text-ink-soft">{method.label}</dt>
                    <dd className="mt-0.5 break-words text-lg font-semibold tracking-tight text-ink">
                      {method.href ? (
                        <a
                          href={method.href}
                          className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                          {...("external" in method && method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {method.value}
                        </a>
                      ) : (
                        method.value
                      )}
                    </dd>
                    <dd className="mt-1 text-sm text-ink-soft">{method.hint}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Awards />
      <FAQ />
    </Sized>
  );
}
