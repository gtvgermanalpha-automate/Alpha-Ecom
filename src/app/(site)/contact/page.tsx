import type { Metadata } from "next";

import { budgetOptions, interestOptions, marketplaces, navLabels, pageCopy, seo, sourceOptions } from "@/lib/content";
import { siteConfig, fullAddress } from "@/lib/site";
import { pageTitle, shareMeta } from "@/lib/og";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { Voices } from "@/components/type/voices";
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
    label: copy.emailLabel,
    value: siteConfig.email,
    hint: copy.emailHint,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: copy.phoneLabel,
    value: siteConfig.phone.trim(),
    hint: copy.phoneHint,
    href: `tel:${siteConfig.phoneHref}`,
  },
  {
    label: copy.hoursLabel,
    value: siteConfig.officeHours,
    hint: siteConfig.timezone,
    href: undefined,
  },
  {
    label: copy.officeLabel,
    value: fullAddress,
    hint: copy.officeHint,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
    external: true,
  },
  // A method with no value (no phone or address set in the dashboard) is left out.
].filter((method) => method.value);

export default function ContactPage() {
  const { video, poster, image } = pageCopy.contact;
  const film = video ? { src: video, poster: poster || image } : { src: FILMS.glasses.src, poster: FILMS.glasses.poster };
  return (
    <Sized page="contact">
      <div className="contact-open">
        <PageHero
          eyebrow={pageCopy.contact.eyebrow}
          title={pageCopy.contact.title}
          description={pageCopy.contact.description}
          breadcrumbs={[{ label: navLabels.contact }]}
          layout="plain"
          cta={null}
        />
        {/* Large screens only: on a phone the form is the next thing under the title. */}
        <div className="contact-film slab-l">
          <Film src={film.src} poster={film.poster} fill sizes="33vw" focus="62% 50%" />
        </div>
      </div>

      <section id="enquiry" className="scroll-mt-20 bg-background pb-[clamp(5rem,10vw,10rem)] pt-[clamp(1.5rem,4vw,4rem)]">
        <Container size="wide" className="grid gap-x-[clamp(3rem,6vw,8rem)] gap-y-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="relative min-w-0">
            <ContactForm
              email={siteConfig.email}
              interestOptions={interestOptions}
              budgetOptions={budgetOptions}
              sourceOptions={sourceOptions}
              services={marketplaces.map(({ slug, name }) => ({ slug, name }))}
            />
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="display-2 is-compact">
              <Voices text={copy.title} />
            </h2>
            <p className="mt-5 max-w-[32rem] leading-relaxed text-ink-soft">
              <RichInline text={copy.text} />
            </p>
            <ul className="mt-7 max-w-[32rem] space-y-4">
              {copy.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3.5 leading-relaxed text-ink">
                  <span className="lean-mark mt-[0.4em]" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>

            <dl className="mt-10">
              {contactMethods.map((method) => (
                <div key={method.label} className="border-t border-line-strong py-5">
                  <dt className="text-[0.9375rem] text-ink-soft">{method.label}</dt>
                  <dd className="mt-1 break-words text-[clamp(1.25rem,1rem+0.7vw,1.75rem)] leading-tight tracking-[-0.035em] text-ink">
                    {method.href ? (
                      <a
                        href={method.href}
                        className="underline decoration-line-strong decoration-1 underline-offset-[0.25em] transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                        {...("external" in method && method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {method.value}
                      </a>
                    ) : (
                      method.value
                    )}
                  </dd>
                  {method.hint ? <dd className="mt-1.5 text-[0.9375rem] text-ink-soft">{method.hint}</dd> : null}
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <Awards dark />
      <FAQ />
    </Sized>
  );
}
