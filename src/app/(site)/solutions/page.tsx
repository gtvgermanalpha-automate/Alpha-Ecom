import type { Metadata } from "next";
import Link from "next/link";

import { pageCopy, seo, serviceLink, solutions } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { cn } from "@/lib/utils";
import { CTA } from "@/components/sections/cta";
import { Approach } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

const { title, description } = seo.solutions;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/solutions" },
  ...shareMeta("/solutions", title, description),
};

export default function SolutionsPage() {
  return (
    <Sized page="solutions">
      <PageTop title={pageCopy.solutions.title} intro={pageCopy.solutions.description} crumbs={[{ label: "Solutions" }]} tone="ink" />
      <nav aria-label="Situations" className="on-dark bg-ink pb-16 text-white lg:pb-24">
        <ul className="wrap">
          {solutions.map((s) => (
            <li key={s.slug} className="border-t border-ink-line last:border-b">
              <a href={`#${s.slug}`} className="t-h2 block py-4 font-[540] text-body-dark transition-colors duration-300 hover:text-white lg:py-5">{s.situation}</a>
            </li>
          ))}
        </ul>
      </nav>
      {solutions.map((s, i) => (
        <section key={s.slug} id={s.slug} className={i % 2 ? "bg-white" : "bg-paper"}>
          <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28">
                <h2 className="t-d2">{s.name}</h2>
                <p className="t-lead mt-5 max-w-[46ch] text-body">{s.summary}</p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <h3 className="t-small tracking-normal text-body">What we would do, in order</h3>
              <ol className="relative mt-5">
                {s.steps.map((step, n) => (
                  <li key={step} className="relative flex gap-5 pb-8 last:pb-0">
                    {n < s.steps.length - 1 ? <span className="absolute bottom-0 left-[0.9375rem] top-8 w-[3px] bg-volt" aria-hidden /> : null}
                    <span className={cn("num relative grid size-[2.0625rem] shrink-0 place-items-center rounded-full text-[0.9375rem] font-[600]", n === s.steps.length - 1 ? "bg-volt text-white" : "border-[3px] border-volt bg-white")}>{n + 1}</span>
                    <span className="t-h4 pt-1">{step}</span>
                  </li>
                ))}
              </ol>
              <ul className="mt-9 flex flex-wrap gap-2" aria-label="Services involved">
                {s.services.map(serviceLink).filter((l) => l !== null).map((l) => (
                  <li key={l.href}><Link href={l.href} className="flex min-h-11 items-center rounded-md bg-mist px-4 text-[0.9375rem] font-[540] transition-colors hover:bg-volt hover:text-white">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
      <Approach tone={solutions.length % 2 ? "white" : "paper"} />
      <CTA title={pageCopy.solutions.ctaTitle} description={pageCopy.solutions.ctaDescription} />
    </Sized>
  );
}
