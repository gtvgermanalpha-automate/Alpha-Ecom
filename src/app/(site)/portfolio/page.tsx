import "@/styles/company.css";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { pageCopy, type Project, projects, seo } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { CTA } from "@/components/sections/cta";
import { Approach, Reviews } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";
import { serviceFilm } from "@/components/sections/service-scenes";
import { Sized } from "@/components/shared/sized";
import { WorkVisual } from "@/components/visuals";
import { RichInline } from "@/components/shared/rich-text";

const { title, description } = seo.caseStudies;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/portfolio" },
  ...shareMeta("/portfolio", title, description),
};

/** One project over the whole screen: what it is on the left, its screen on the right. */
function Case({ project: p }: { project: Project }) {
  const scene = p.visual === "Picture" ? null : serviceFilm[p.visual];
  return (
    <article className="case on-stone flex items-center bg-stone text-ink">
      {scene ? <Film name={scene.film} fill focus={scene.focus} /> : p.image?.startsWith("/") ? <Image src={p.image} alt="" fill sizes="100vw" className="still object-cover" /> : null}
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgb(214_226_237/.98)_34%,rgb(214_226_237/.1)_74%)] max-lg:bg-[linear-gradient(180deg,rgb(214_226_237/.98)_46%,rgb(203_216_228/.4))]"
        aria-hidden
      />
      <div className="wrap relative grid items-center gap-x-14 gap-y-10 pb-[calc(4rem+var(--round))] pt-20 lg:grid-cols-12 lg:py-16 xl:gap-x-20">
        <div className="lg:col-span-6">
          <p className="t-small mb-6 inline-block rounded-full bg-white px-4 py-1.5 font-[560] text-ink">{p.kind === "Client project" ? p.client || "Client project" : p.kind}</p>
          <h2 className="t-d1"><Link href={`/portfolio/${p.slug}`} className="after:absolute after:inset-0">{keep(p.title)}</Link></h2>
          <p className="t-lead mt-6 max-w-[42ch] font-[450]"><RichInline text={keep(p.excerpt)} /></p>
          <p className="mt-7"><span className="wire" aria-hidden>See how it works</span></p>
        </div>
        {scene && p.visual !== "Picture" ? <div className="min-w-0 lg:col-span-6"><WorkVisual name={p.visual} className="mx-auto max-w-[38rem] lg:mr-0" /></div> : null}
      </div>
    </article>
  );
}

export default function WorkPage() {
  const measured = projects.filter((p) => p.kind !== "Client project" && p.measures.length);
  return (
    <Sized page="caseStudies">
      <PageTop title={pageCopy.caseStudies.title} intro={pageCopy.caseStudies.description} crumbs={[{ label: "Work" }]} tone="stone" film="market" focus="50% 40%" />
      <section className="after-top relative" aria-label="Projects">
        {projects.map((p) => <Case key={p.slug} project={p} />)}
      </section>
      {measured.length ? (
        <section className="sheet-top z-10 bg-paper">
          <div className="wrap band">
            <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-12">
              <h2 className="t-d1 lg:col-span-8">What we would measure</h2>
              <p className="t-lead max-w-[40ch] text-body lg:col-span-4">There are no results to show for a concept. These are the numbers that would tell us it works.</p>
            </div>
            <div className="mt-14 lg:mt-20">
              {measured.map((p) => (
                <div key={p.slug} className="grid gap-x-16 gap-y-4 border-t-2 border-ink py-9 lg:grid-cols-12 lg:py-12">
                  <h3 className="t-h4 lg:col-span-4"><Link href={`/portfolio/${p.slug}`} className="wire">{p.title}</Link></h3>
                  <ul className="space-y-3 lg:col-span-8">
                    {p.measures.map((m) => <li key={m} className="ink-in t-h2"><span>{m}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <Approach tone="mist" />
      <Reviews />
      <CTA title={pageCopy.caseStudies.ctaTitle} description={pageCopy.caseStudies.ctaDescription} />
    </Sized>
  );
}
