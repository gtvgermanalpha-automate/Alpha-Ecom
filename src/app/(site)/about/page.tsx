import "@/styles/company.css";

import type { Metadata } from "next";

import { about, offices, pageCopy, seo } from "@/lib/content";
import { cn, keep } from "@/lib/utils";
import { shareMeta } from "@/lib/og";
import { AboutStory } from "@/components/sections/about-story";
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

const grounds = ["on-dark bg-ink text-white", "on-stone bg-stone text-ink", "bg-stone-soft text-ink"];

export default function AboutPage() {
  return (
    <Sized page="about">
      <PageTop title={pageCopy.about.title} intro={pageCopy.about.description} crumbs={[{ label: "About" }]} tone="stone" film="shopfront" focus="64% 40%" shade="bg-[linear-gradient(0deg,rgb(226_229_232/.97)_10%,rgb(226_229_232/.62)_36%,rgb(226_229_232/0)_70%)] max-lg:bg-[linear-gradient(0deg,rgb(226_229_232/.97)_28%,rgb(226_229_232/.72)_58%,rgb(226_229_232/0)_88%)]" />
      <section className="after-top sheet-top z-10 bg-paper pb-[clamp(4.5rem,8vw,7rem)]">
        <h2 className="ink-in t-d1 wrap max-w-none pb-14 pt-[clamp(4.5rem,9vw,9rem)] !leading-[1.04] lg:pb-20"><span>{keep(about.title)}</span></h2>
        <AboutStory paragraphs={about.paragraphs} />
      </section>

      {about.figures.length ? (
        <section className="on-dark sheet-top z-10 overflow-clip bg-ink pb-[clamp(4rem,8vw,7rem)] pt-[clamp(4rem,8vw,7rem)] text-white">
          <dl className="wrap num flex flex-col gap-x-10 gap-y-9 md:flex-row md:justify-between">
            {about.figures.map((f, i) => (
              <div key={f.label} className="rise flex flex-col-reverse justify-end" style={{ "--rise": `${4 + i * 5}rem` } as React.CSSProperties}>
                <dt className="t-lead mt-3 max-w-[20ch] text-body-dark">{keep(f.label)}</dt>
                <dd className="font-display text-[clamp(6rem,14.2vw,15rem)] font-[500] leading-[0.82] tracking-[-0.06em] text-stone">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <WhyAlpha />

      {about.principles.length ? (
        <section className="bg-mist">
          <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-16">
                <h2 className="t-d2">How we work with you</h2>
                <p className="t-lead mt-6 max-w-[34ch] text-body">We work with sellers in {/^[A-Z]{2,}$/.test(offices[0]?.country ?? "") ? "the " : ""}{offices.map((o) => o.country).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
              </div>
            </div>
            <dl className="space-y-5 lg:col-span-8 lg:space-y-8">
              {about.principles.map((p, i) => (
                <div key={p.title} className={cn("stack-card flex flex-col justify-between gap-10 p-7 sm:p-12", grounds[i % grounds.length])} style={{ "--i": i } as React.CSSProperties}>
                  <dt className="t-d1 max-w-[11ch]">{p.title}</dt>
                  <dd className={cn("t-lead max-w-[44ch]", i % 3 === 0 ? "text-body-dark" : "font-[450]")}>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      <Approach />
      <Reviews />
      <CTA title={pageCopy.about.ctaTitle} description={pageCopy.about.ctaDescription} />
    </Sized>
  );
}
