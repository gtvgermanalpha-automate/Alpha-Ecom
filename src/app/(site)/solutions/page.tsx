import type { Metadata } from "next";
import Link from "next/link";

import { pageCopy, seo, serviceLink, services, solutions } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { CTA } from "@/components/sections/cta";
import { Approach } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { serviceFilm } from "@/components/sections/service-scenes";
import { ProblemStage } from "@/components/sections/service-stage";
import { Sized } from "@/components/shared/sized";
import "@/styles/services.css";
import { Hint } from "@/components/shared/hint";
import { RichInline } from "@/components/shared/rich-text";

const { title, description } = seo.solutions;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions" },
  ...shareMeta("/solutions", title, description),
};

/** The answer to one problem: what it needs, what happens in which order, and who does it. */
function Answer({ solution: s }: { solution: (typeof solutions)[number] }) {
  // The rising steps suit a store that has stalled; the others borrow the picture of their first service.
  const f = s.slug === "fix-a-store-that-stalled" ? serviceFilm.Campaigns : serviceFilm[services.find((x) => x.slug === s.services[0])?.visual ?? "Storefront"];
  return (
    <div className="sv-stage-answer on-stone flex flex-col bg-white text-ink">
      <div className="relative min-h-44 flex-1"><Film name={f.film} fill focus={f.focus} sizes="(max-width: 1024px) 100vw, 60vw" /></div>
      <div className="p-6 sm:p-9 lg:px-11">
        <h3 className="t-d2">{keep(s.name)}</h3>
        <p className="t-lead mt-4 max-w-[52ch] font-[450]"><RichInline text={keep(s.summary)} /></p>
        <h4 className="t-small mt-7 font-[600] !tracking-normal">What we would do, in order</h4>
        <ol className="sv-stage-steps mt-5">
          {s.steps.map((step, n) => (
            <li key={step}>
              <span className="num absolute left-0 top-0 grid size-[2.375rem] place-items-center rounded-full bg-ink text-[0.9375rem] font-[600] text-white" aria-hidden>{n + 1}</span>
              <span className="t-h4 block pt-1.5 font-[520]">{step}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Services involved">
          {s.services.map(serviceLink).filter((l) => l !== null).map((l) => (
            <li key={l.href}><Link href={l.href} className="flex min-h-12 items-center rounded-full bg-sky px-6 font-[540] transition-colors hover:bg-ink hover:text-white">{keep(l.label)}</Link></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <Sized page="solutions">
      <div className="sv-opened">
      <PageTop title={pageCopy.solutions.title} intro={pageCopy.solutions.description} crumbs={[{ label: "Solutions" }]} tone="stone" film="ride" focus="62% 50%" shade="sv-shade-Mapping" />
      <section className="lit sheet-top z-10 bg-sky" aria-label="Choose your problem">
        <div className="wrap pb-[var(--band)] pt-[var(--band-tight)]">
          <Hint className="mb-6">Press your problem to see the plan</Hint>
          <ProblemStage items={solutions.map((s) => ({ slug: s.slug, situation: s.situation, panel: <Answer solution={s} /> }))} />
        </div>
      </section>
      <Approach />
      <CTA title={pageCopy.solutions.ctaTitle} description={pageCopy.solutions.ctaDescription} />
      </div>
    </Sized>
  );
}
