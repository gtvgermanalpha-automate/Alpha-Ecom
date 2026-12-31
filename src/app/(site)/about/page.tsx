import type { Metadata } from "next";

import { about, offices, pageCopy, seo } from "@/lib/content";
import { keep } from "@/lib/utils";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { Approach, Reviews, WhyAlpha } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

const { title, description } = seo.about;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  ...shareMeta("/about", title, description),
};

export default function AboutPage() {
  return (
    <Sized page="about">
      <PageTop title={pageCopy.about.title} intro={pageCopy.about.description} crumbs={[{ label: "About" }]} tone="volt" />
      <section className="bg-paper">
        <div className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <h2 className="t-d2 lg:col-span-7">{about.title}</h2>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {about.paragraphs.map((p, i) => <p key={p} className={i === 0 ? "t-lead" : "t-body text-body"}>{keep(p)}</p>)}
          </div>
        </div>
        {about.figures.length ? (
          <dl className="wrap num grid grid-cols-3 gap-x-4 pb-[clamp(4.5rem,9vw,8.5rem)] ">
            {about.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-t-[3px] border-ink pt-5">
                <dt className="t-body mt-2 text-body max-sm:text-[0.875rem] max-sm:leading-snug">{keep(f.label)}</dt><dd className="t-d1">{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
      <WhyAlpha />
      {about.principles.length ? (
        <section className="on-dark bg-ink text-white">
          <div className="wrap band">
            <h2 className="t-h2">How we work with you</h2>
            <dl className="mt-10">
              {about.principles.map((p) => (
                <div key={p.title} className="grid gap-x-16 gap-y-2 border-t border-ink-line py-8 lg:grid-cols-12 lg:items-baseline">
                  <dt className="t-d2 lg:col-span-7">{p.title}</dt><dd className="t-lead text-body-dark lg:col-span-5">{p.text}</dd>
                </div>
              ))}
            </dl>
            <p className="t-lead mt-10 text-body-dark">We work with sellers in {offices.map((o) => o.country).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
          </div>
        </section>
      ) : null}
      <Approach />
      <Reviews />
      <CTA title={pageCopy.about.ctaTitle} description={pageCopy.about.ctaDescription} />
    </Sized>
  );
}
