import type { Metadata } from "next";

import { home, offices, pageCopy, sectionCopy, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { fullAddress, siteConfig } from "@/lib/site";
import { ContactForm } from "@/components/forms/contact-form";
import { Questions } from "@/components/sections/home-sections";
import { Sized } from "@/components/shared/sized";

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
      <section className="page-in bg-mist pb-[clamp(4rem,8vw,7rem)] pt-[calc(var(--head)+2rem)] lg:pt-[calc(var(--head)+3.25rem)]">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="t-d2">{pageCopy.contact.title}</h1>
            <p className="t-lead mt-6 max-w-[42ch] text-body">{pageCopy.contact.description}</p>
            <a href={`mailto:${siteConfig.email}`} className="wire mt-8 inline-block text-[1.25rem] tracking-[-0.02em]">{siteConfig.email}</a>
            {siteConfig.phone ? <p className="mt-3"><a href={`tel:${siteConfig.phoneHref}`} className="wire text-[1.25rem]">{siteConfig.phone}</a></p> : null}
            <p className="t-small mt-3 text-body">{siteConfig.officeHours}, {siteConfig.timezone}</p>
            {fullAddress ? <p className="t-small mt-1 text-body">{fullAddress}</p> : null}
            <h2 className="t-h4 mt-14">What happens next</h2>
            <ol className="mt-5">
              {next.map((n, i) => (
                <li key={n} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < next.length - 1 ? <span className="absolute bottom-0 left-[0.8125rem] top-7 w-[3px] bg-volt" aria-hidden /> : null}
                  <span className="num relative grid size-[1.8125rem] shrink-0 place-items-center rounded-full border-[3px] border-volt bg-white text-[0.8125rem] font-[620]">{i + 1}</span>
                  <span className="t-body max-w-[42ch] text-body">{n}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7"><ContactForm interests={home.interestOptions} budgets={home.budgetOptions} sources={home.sourceOptions} email={siteConfig.email} /></div>
        </div>
      </section>
      <section className="on-dark bg-ink text-white">
        <div className="wrap band-tight grid items-end gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><h2 className="t-h2">{sectionCopy.locations.title}</h2><p className="t-body mt-4 max-w-[40ch] text-body-dark">{sectionCopy.locations.description}</p></div>
          <ul className="flex flex-wrap gap-x-12 gap-y-2 lg:col-span-7 lg:justify-end">{offices.map((o) => <li key={o.country} className="t-d1">{o.country}</li>)}</ul>
        </div>
      </section>
      <Questions tone="white" />
    </Sized>
  );
}
