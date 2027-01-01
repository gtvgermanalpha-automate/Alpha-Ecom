import { Suspense } from "react";

import { home, sectionCopy } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { BriefStarter } from "@/components/sections/brief-starter";
import { RichInline } from "@/components/shared/rich-text";

/** Close of every page: the studio from above, and the first question of the brief. */
export function CTA({ title, description }: { title?: string; description?: string }) {
  return (
    <section className="on-stone sheet-top z-10 overflow-clip bg-stone text-ink">
      <Film name="over" fill focus="80% 50%" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#cbd8e4_18%,rgb(203_216_228/.72)_46%,transparent_72%)] max-lg:bg-[linear-gradient(180deg,#cbd8e4_30%,rgb(203_216_228/.45))]" aria-hidden />
      <div className="wrap relative pb-[var(--band)] pt-[var(--band)]">
        <h2 className="t-d1 max-w-[12ch]">{keep(title || sectionCopy.cta.title)}</h2>
        <p className="t-lead mt-6 max-w-[42ch] font-[450]"><RichInline text={keep(description || sectionCopy.cta.description)} /></p>
        <div className="mt-10 max-w-[38rem]">
          <Suspense><BriefStarter options={home.interestOptions} email={siteConfig.email} /></Suspense>
        </div>
      </div>
    </section>
  );
}
