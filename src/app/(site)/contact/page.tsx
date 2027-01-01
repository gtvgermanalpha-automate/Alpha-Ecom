import "@/styles/company.css";

import type { Metadata } from "next";

import { home, offices, pageCopy, sectionCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { fullAddress, siteConfig } from "@/lib/site";
import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { ContactForm } from "@/components/forms/contact-form";
import { Questions } from "@/components/sections/home-sections";
import { OfficeClocks } from "@/components/sections/office-clocks";
import { Sized } from "@/components/shared/sized";
import { RichInline } from "@/components/shared/rich-text";

const { title, description } = seo.contact;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  ...shareMeta("/contact", title, description),
};

const next = [
  "We read your message and look at your store or listings.",
  "Within one business day you hear from us, with questions or a time to talk.",
  "On a free 60-minute call we go through what we found and what we would do first.",
];

export default function ContactPage() {
  return (
    <Sized page="contact">
      <section data-ground="stone" className="on-stone page-in relative bg-stone text-ink">
        {/* The film stays in the window while the form passes over it. */}
        <div className="absolute inset-0 overflow-clip" aria-hidden>
          <div className="sticky top-0 h-svh">
            <Film name="ride" fill priority focus="60% 50%" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(203_216_228/.94)_10%,rgb(203_216_228/.5)_60%,rgb(203_216_228/.75))]" />
          </div>
        </div>
        <div className="wrap relative pb-[calc(clamp(4rem,8vw,7rem)+var(--round))] pt-[calc(var(--head)+1.5rem)] lg:pt-[calc(var(--head)+2.5rem)]">
          <div className="mb-10 grid items-end gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-12">
            <h1 className="t-d1 lg:col-span-8"><span className="line"><span className="block">{keep(pageCopy.contact.title)}</span></span></h1>
            <p className="t-lead max-w-[40ch] font-[450] lg:col-span-4"><RichInline text={keep(pageCopy.contact.description)} /></p>
          </div>
          <ContactForm interests={home.interestOptions} budgets={home.budgetOptions} sources={home.sourceOptions} email={siteConfig.email}>
            <p className="t-body">Rather write it yourself?</p>
            <a href={`mailto:${siteConfig.email}`} className="wire mt-1 inline-block font-display text-[clamp(1.25rem,1.9vw,1.625rem)] tracking-[-0.025em]">{siteConfig.email}</a>
            {siteConfig.phone ? <p className="mt-2"><a href={`tel:${siteConfig.phoneHref}`} className="wire text-[1.25rem]">{siteConfig.phone}</a></p> : null}
            {fullAddress ? <p className="t-small mt-3">{fullAddress}</p> : null}
          </ContactForm>
        </div>
      </section>

      <section className="on-stone sheet-top z-10 bg-sage text-ink">
        <div className="wrap band">
          <h2 className="t-d1">What happens next</h2>
          <ol className="mt-12 lg:mt-20">
            {next.map((n, i) => (
              <li key={n} style={{ "--i": i } as React.CSSProperties} className="relative pb-12 last:pb-0 lg:pb-16 lg:pl-[calc(var(--i)*17%)]">
                <span className="co-grow mb-6 block h-1 bg-ink" aria-hidden />
                <div className="flex items-start gap-6 sm:gap-10">
                  <span className="num font-display text-[clamp(3.5rem,7vw,7rem)] font-[500] leading-[0.8] tracking-[-0.05em]">{i + 1}</span>
                  <p className="t-h3 max-w-[30ch] !leading-[1.25] lg:text-[2.125rem]">{n}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="lit bg-sky">
        <div className="wrap band">
          <div className="mb-12 grid items-end gap-x-16 gap-y-5 lg:mb-16 lg:grid-cols-12">
            <h2 className="t-d1 lg:col-span-7">{sectionCopy.locations.title}</h2>
            <p className="t-lead max-w-[40ch] text-body-dark lg:col-span-5"><RichInline text={sectionCopy.locations.description} /></p>
          </div>
          <OfficeClocks countries={offices.map((o) => o.country)} hours={siteConfig.officeHours} timezone={siteConfig.timezone} />
        </div>
      </section>
      <Questions tone="white" />
    </Sized>
  );
}
