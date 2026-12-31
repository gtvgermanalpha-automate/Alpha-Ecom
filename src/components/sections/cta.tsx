import { Suspense } from "react";

import { home, sectionCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { keep } from "@/lib/utils";
import { BriefStarter } from "@/components/sections/brief-starter";

/** Close of every page: the visitor starts the brief here and finishes it on the contact page. */
export function CTA({ title, description }: { title?: string; description?: string }) {
  return (
    <section className="on-dark overflow-clip bg-volt text-white">
      <div className="wrap band grid items-end gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="t-d1 !leading-[1]">{keep(title || sectionCopy.cta.title)}</h2>
          <p className="t-lead mt-7 max-w-[44ch]">{keep(description || sectionCopy.cta.description)}</p>
        </div>
        <div className="rise lg:col-span-6 lg:col-start-7">
          <Suspense><BriefStarter options={home.interestOptions} email={siteConfig.email} /></Suspense>
        </div>
      </div>
    </section>
  );
}
