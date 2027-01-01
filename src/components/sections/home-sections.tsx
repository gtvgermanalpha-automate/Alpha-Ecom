import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { about, faqs, insights, platforms, processSteps, projects, sectionCopy, testimonials, whyUs } from "@/lib/content";
import { cn, keep } from "@/lib/utils";
import { ArticleCard } from "@/components/shared/article-card";
import { FaqList } from "@/components/shared/faq-list";
import { ProjectVisual } from "@/components/sections/project-visual";
import { Film, type FilmName } from "@/components/film/film";
import { RichInline } from "@/components/shared/rich-text";

/** Pictures set into the statement, straight after the word they show. */
const clips: Record<string, FilmName> = { store: "shopfront", marketplaces: "market", automate: "ride" };

/** What we do, said once and large, with small pictures set into the line, then the figures. */
export function Positioning() {
  const words = keep(sectionCopy.positioning.title).split(" ");
  return (
    <section className="sheet-top z-10 bg-paper">
      <div className="wrap pb-[clamp(5rem,9vw,8rem)] pt-[var(--band)]">
        <h2 className="t-d1 max-w-[19ch] !leading-[1.1] lg:max-w-[24ch] [text-wrap:wrap]">
          {words.map((w, i) => {
            const film = clips[w.toLowerCase().replace(/[^a-z]/g, "")];
            return (
              <React.Fragment key={i}>
                {film ? <span className="whitespace-nowrap">{w} <Film name={film} sizes="240px" className="clip-in !inline-block h-[0.74em] w-[1.7em] rounded-full align-[-0.06em]" /></span> : w}{" "}
              </React.Fragment>
            );
          })}
        </h2>
        <div className="mt-12 grid lg:mt-16 lg:grid-cols-12">
          <p className="t-lead max-w-[46ch] text-body lg:col-span-5 lg:col-start-8"><RichInline text={keep(sectionCopy.positioning.description)} /></p>
        </div>
        <div className="mt-16 grid gap-x-16 gap-y-10 border-t border-line pt-10 lg:mt-24 lg:grid-cols-12 lg:pt-14">
          <div className="lg:col-span-5">
            <h3 className="t-h3 max-w-[18ch]">{keep(sectionCopy.day.title)}</h3>
            <p className="t-body mt-4 max-w-[44ch] text-body"><RichInline text={keep(sectionCopy.day.description)} /></p>
          </div>
          <dl className="grid grid-cols-3 gap-x-5 lg:col-span-7">
            {about.figures.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="t-small mt-3 max-w-[14ch] leading-snug text-body">{keep(f.label)}</dt>
                <dd className="t-d2 leading-none">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Every channel we work on, passing by. */
export function PlatformBand() {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {platforms.map((m) => (
        <li key={m.slug} className="mr-4 sm:mr-6">
          <Link href={`/services/${m.slug}`} tabIndex={hidden ? -1 : undefined} prefetch={false} className="grid h-24 w-44 place-items-center rounded-full bg-white px-9 transition-colors duration-300 hover:bg-stone-soft sm:h-32 sm:w-64 sm:px-14">
            <Image src={m.logo} alt={m.name} width={150} height={70} className="max-h-10 w-auto max-w-full object-contain sm:max-h-14" />
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <section className="bg-mist">
      <div className="py-[var(--band)]">
        <div className="wrap mb-10 grid items-end gap-x-16 gap-y-5 lg:mb-14 lg:grid-cols-12">
          <h2 className="t-d2 lg:col-span-7">{sectionCopy.platforms.title}</h2>
          <div className="lg:col-span-5">
            <p className="t-lead max-w-[44ch] text-body"><RichInline text={sectionCopy.platforms.description} /></p>
            <Link href="/platforms" className="wire mt-5 inline-block">See what can sync</Link>
          </div>
        </div>
        <div className="marquee-box overflow-hidden"><div className="marquee">{row()}{row(true)}{row(true)}{row(true)}</div></div>
      </div>
    </section>
  );
}

/** Why us: seven reasons at full size. The one being read is lit. */
export function WhyAlpha() {
  return (
    <section className="on-stone bg-sage text-ink">
      <div className="wrap band">
        <div className="grid gap-x-16 gap-y-5 pb-10 lg:grid-cols-12 lg:pb-16">
          <h2 className="t-h3 lg:col-span-5">{sectionCopy.whyUs.title}</h2>
          <p className="t-lead max-w-[48ch] font-[450] lg:col-span-6 lg:col-start-7"><RichInline text={sectionCopy.whyUs.description} /></p>
        </div>
        <dl>
          {whyUs.map((r) => (
            <div key={r.slug} className="reason grid items-baseline gap-x-16 gap-y-2 border-t border-ink/25 py-7 lg:grid-cols-12 lg:py-9">
              <dt className="t-d2 lg:col-span-8">{keep(r.title)}</dt>
              <dd className="t-body max-w-[36ch] font-[450] lg:col-span-4"><RichInline text={keep(r.description)} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Work, large. Everything that is not a client project says so. */
export function WorkFeature({ limit = 3 }: { limit?: number }) {
  const list = projects.slice(0, limit);
  if (!list.length) return null;
  return (
    <section className="bg-paper">
      <div className="wrap band">
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-12">
          <h2 className="t-d1 lg:col-span-7">{sectionCopy.caseStudies.title}</h2>
          <div className="lg:col-span-5">
            <p className="t-lead max-w-[44ch] text-body"><RichInline text={sectionCopy.caseStudies.description} /></p>
            <Link href="/portfolio" className="wire mt-5 inline-block">All work</Link>
          </div>
        </div>
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {list.map((p, i) => <ProjectRow key={p.slug} index={i} project={p} />)}
        </div>
      </div>
    </section>
  );
}

export function ProjectRow({ project: p, index: i, as: H = "h3" }: { project: (typeof projects)[number]; index: number; as?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <ProjectVisual project={p} flip={i % 2 === 1} />
      <div className="mt-7 grid items-start gap-x-12 gap-y-3 lg:grid-cols-12">
        <H className="t-h2 lg:col-span-6"><Link href={`/portfolio/${p.slug}`} className="svc-link after:absolute after:inset-0">{p.title}</Link></H>
        <p className="t-body max-w-[46ch] text-body lg:col-span-4"><RichInline text={p.excerpt} /></p>
        <p className="lg:col-span-2 lg:justify-self-end"><span className="t-small inline-block whitespace-nowrap rounded-full bg-mist px-4 py-1.5 font-[540]">{p.kind === "Client project" ? p.client || "Client project" : p.kind}</span></p>
      </div>
    </article>
  );
}

/** The five steps climb: each one stands on the step before it. */
export function Approach({ tone = "paper" }: { tone?: "paper" | "white" }) {
  return (
    <section className={tone === "white" ? "bg-white" : "bg-paper"}>
      <div className="wrap band">
        <h2 className="t-d1 max-w-[14ch]">{sectionCopy.approach.title}</h2>
        {sectionCopy.approach.description ? <p className="t-lead mt-5 max-w-[50ch] text-body"><RichInline text={sectionCopy.approach.description} /></p> : null}
        <ol className="climb mt-12 lg:mt-0" style={{ "--n": processSteps.length } as React.CSSProperties}>
          {processSteps.map((s, i) => (
            <li key={s.slug} style={{ "--i": i } as React.CSSProperties} className="climb-step">
              <div className="climb-text">
                <p className="num text-[0.9375rem] font-[560] text-strong">{s.number}</p>
                <h3 className="t-h3 mt-1.5">{s.title}</h3>
                <p className="t-small mt-2.5 text-body"><RichInline text={s.description} /></p>
              </div>
              <p className="climb-block t-small"><span>You get</span><span className="block font-[560]">{s.deliverable}</span></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Hidden until the dashboard holds at least one real review. */
export function Reviews() {
  if (!testimonials.length) return null;
  return (
    <section className="bg-white">
      <div className="wrap band">
        <h2 className="t-h2">{sectionCopy.testimonials.title}</h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.slug} className="border-t-2 border-ink pt-6">
              <blockquote className="t-h3 !font-[480]"><RichInline text={t.quote} /></blockquote>
              <figcaption className="t-small mt-5"><span className="font-[560]">{t.name}</span>, <span className="text-body">{t.role}, {t.company}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LatestGuides() {
  const [lead, ...rest] = insights.slice(0, 4);
  if (!lead) return null;
  return (
    <section className="bg-mist">
      <div className="wrap band">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="t-h2">{sectionCopy.insights.title}</h2>
          <Link href="/blog" className="wire">All guides</Link>
        </div>
        <ArticleCard post={lead} wide />
        <div className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
          {rest.map((p, i) => <div key={p.slug} className={cn(i === 2 && "sm:max-lg:hidden")}><ArticleCard post={p} /></div>)}
        </div>
      </div>
    </section>
  );
}

export function Questions({ items = faqs, title = sectionCopy.faq.title, description = sectionCopy.faq.description, structured, tone = "paper" }: { items?: { question: string; answer: string }[]; title?: string; description?: string; structured?: boolean; tone?: "paper" | "white" }) {
  if (!items.length) return null;
  return (
    <section id="faq" className={tone === "white" ? "bg-white" : "bg-paper"}>
      <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="t-h2">{title}</h2>
          {description ? <p className="t-body mt-4 max-w-[36ch] text-body">{description}</p> : null}
        </div>
        <div className="lg:col-span-8"><FaqList items={items} structured={structured} /></div>
      </div>
    </section>
  );
}
