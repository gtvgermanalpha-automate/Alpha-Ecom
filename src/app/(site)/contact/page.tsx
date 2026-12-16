import type { Metadata } from "next";
import { Mail, Phone, Clock, Check, MapPin } from "lucide-react";

import { navLabels, offices, sectionCopy, seo, pageCopy } from "@/lib/content";
import { siteConfig, fullAddress } from "@/lib/site";
import { shareMeta } from "@/lib/og";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageHero } from "@/components/sections/page-hero";
import { FAQ } from "@/components/sections/faq";
import { ContactForm } from "@/components/forms/contact-form";
import { Sized } from "@/components/shared/sized";

const title = seo.contact.title;
const description = seo.contact.description;

export const metadata: Metadata = {
  title,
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
    value: siteConfig.phone,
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
];

export default function ContactPage() {
  return (
    <Sized page="contact">
      <PageHero
        eyebrow={pageCopy.contact.eyebrow}
        title={pageCopy.contact.title}
        description={pageCopy.contact.description}
        breadcrumbs={[{ label: navLabels.contact }]}
        image={pageCopy.contact.image}
        video="/videos/page-contact.mp4"
        poster="/videos/posters/page-contact.jpg"
      />

      {/* Consultation + form */}
      <section className="bg-background py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5">
            {/* LEFT — consultation card + contact methods */}
            <div className="lg:col-span-2">
              <Reveal direction="left">
                <div className="relative overflow-hidden rounded-3xl bg-petrol-800 bg-[linear-gradient(60deg,#062836_0%,#0a4f5a_60%,#0f7f88_100%)] p-8 text-white shadow-card ring-1 ring-inset ring-white/10">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-habanero/30 blur-3xl"
                    aria-hidden
                  />
                  <div className="relative">
                    <span className="eyebrow text-aster-700">
                      <span className="h-px w-6 bg-aster" aria-hidden />
                      {copy.eyebrow}
                    </span>
                    <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                      {copy.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-white/70">{copy.text}</p>

                    <ul className="mt-7 space-y-4">
                      {copy.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-aster-100 text-aster">
                            <Check className="size-3.5" strokeWidth={3} />
                          </span>
                          <span className="text-sm leading-relaxed text-white/80">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Contact-method cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {contactMethods.map((method, i) => {
                  const MethodIcon = method.icon;
                  const inner = (
                    <div className="flex items-start gap-4 card-navy card-lift rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-aster hover:shadow-card">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-aster-100 text-aster-700 ring-1 ring-aster-200">
                        <MethodIcon className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {method.label}
                        </p>
                        <p className="mt-1 break-words font-semibold text-navy">{method.value}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{method.hint}</p>
                      </div>
                    </div>
                  );
                  return (
                    <Reveal key={method.label} direction="up" delay={i + 1}>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="block"
                          {...("external" in method && method.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        >
                          {inner}
                        </a>
                      ) : (
                        inner
                      )}
                    </Reveal>
                  );
                })}
              </div>
            </div>

            {/* RIGHT — form */}
            <div className="lg:col-span-3">
              <Reveal direction="right">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section className="bg-luster-50 py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow={sectionCopy.locations.eyebrow}
            title={sectionCopy.locations.title}
            description={sectionCopy.locations.description}
            className="mb-14"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offices.map((office, i) => (
              <Reveal key={office.country} direction="up" delay={i + 1}>
                <article className="h-full card-navy card-lift rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-aster hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl leading-none" aria-hidden>
                      {office.flag}
                    </span>
                    <span className="grid size-9 place-items-center rounded-lg bg-aster-100 text-aster-700">
                      <MapPin className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy">{office.country}</h3>
                  {copy.countryLine ? <p className="text-sm font-semibold text-aster-700">{copy.countryLine}</p> : null}
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FAQ />
    </Sized>
  );
}
