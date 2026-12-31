import Link from "next/link";
import * as React from "react";

import { about, faqs, insights, processSteps, projects, sectionCopy, services, testimonials, whyUs } from "@/lib/content";
import { cn, keep } from "@/lib/utils";
import { ArticleCard } from "@/components/shared/article-card";
import { FaqList } from "@/components/shared/faq-list";
import { ProjectVisual } from "@/components/sections/project-visual";
import { WorkVisual } from "@/components/visuals";

/** What Alpha is, said once and large. The text darkens as it is read. */
export function Positioning() {
  return (
    <section className="bg-paper">
      <div className="wrap band">
        <h2 className="ink-in max-w-[24ch] text-[length:calc(clamp(1.75rem,1.1rem+2.9vw,3.625rem)*var(--h,1))] font-[540] leading-[1.12] tracking-[-0.042em] sm:max-w-[30ch]">
          <span>{keep(sectionCopy.positioning.title)}</span>
        </h2>
        <div className="mt-12 grid gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-12">
          <p className="t-lead max-w-[48ch] text-body lg:col-span-5">{keep(sectionCopy.positioning.description)}</p>
          {about.figures.length ? (
            <dl className="num grid grid-cols-[repeat(3,auto)] items-start justify-between gap-x-5 sm:justify-start sm:gap-x-16 lg:col-span-7 lg:justify-end">
              {about.figures.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="t-small mt-1.5 max-w-[14ch] text-body max-sm:text-[0.875rem] max-sm:leading-snug">{keep(f.label)}</dt>
                  <dd className="text-[2.25rem] font-[540] leading-none tracking-[-0.045em]">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}

const Items = ({ items, className }: { items: { title: string }[]; className?: string }) => (
  <>
    <p className="t-body mt-6 sm:hidden">{items.map((i) => i.title).join(", ")}.</p>
    <ul className={cn("t-body max-sm:hidden", className)}>{items.map((i) => <li key={i.title}>{i.title}</li>)}</ul>
  </>
);

/** The five services as one patchwork of full-width fields. No two share a layout. */
export function ServicesSpread({ heading = true }: { heading?: boolean }) {
  const [dev, market, auto, ads, ops, ...more] = services;
  const H = heading ? "h3" : "h2";
  const Title = ({ s }: { s: (typeof services)[number] }) => (
    <H className="t-d2"><Link href={`/services/${s.slug}`} className="svc-link">{keep(s.name)}</Link></H>
  );
  const More = ({ s }: { s: (typeof services)[number] }) => (
    <Link href={`/services/${s.slug}`} className="wire mt-8 inline-block">See {keep(s.name.toLowerCase())}</Link>
  );
  return (
    <section id="services">
      {heading ? (
        <div className="bg-white">
          <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-4 pb-6 pt-[clamp(4.5rem,9vw,8.5rem)]">
            <h2 className="t-h2">{sectionCopy.services.title}</h2>
            <p className="t-lead text-body">{sectionCopy.services.description}</p>
          </div>
        </div>
      ) : null}

      {/* Storefront: the picture leads */}
      {dev ? (
        <div className="bg-white">
          <div className="wrap band-tight grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="unmask lg:order-2 lg:col-span-7 min-[1400px]:-mr-16"><WorkVisual name={dev.visual} /></div>
            <div className="lg:col-span-5">
              <Title s={dev} />
              <p className="t-lead mt-5 max-w-[42ch] text-body">{keep(dev.summary)}</p>
              <Items items={dev.items} className="mt-7 space-y-1.5" />
              <More s={dev} />
            </div>
          </div>
        </div>
      ) : null}

      {/* Marketplaces and automation: two fields side by side, unequal */}
      <div className="grid lg:grid-cols-[1fr_1.12fr]">
        {market ? (
          <div className="bg-mist">
            <div className="mx-auto flex h-full flex-col lg:max-w-2xl px-5 py-16 sm:px-8 lg:mr-0 lg:px-12 lg:py-24">
              <Title s={market} />
              <p className="t-lead mt-5 max-w-[42ch] text-body">{keep(market.summary)}</p>
              <WorkVisual name={market.visual} className="mt-10" />
              <p className="t-body mt-10 max-w-[48ch]">{market.items.map((i) => i.title).join(", ")}.</p>
              <div className="mt-auto"><More s={market} /></div>
            </div>
          </div>
        ) : null}
        {auto ? (
          <div className="on-dark bg-ink text-white">
            <div className="mx-auto flex h-full flex-col lg:max-w-[47rem] px-5 py-16 sm:px-8 lg:ml-0 lg:px-14 lg:py-24">
              <WorkVisual name={auto.visual} />
              <div className="mt-12"><Title s={auto} /></div>
              <p className="t-lead mt-5 max-w-[44ch] text-body-dark">{keep(auto.summary)}</p>
              <Items items={auto.items} className="mt-7 grid gap-x-8 gap-y-1.5 text-body-dark sm:grid-cols-2" />
              <div className="mt-auto"><More s={auto} /></div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Marketing: a rule you can read */}
      {ads ? (
        <div className="bg-paper">
          <div className="wrap band-tight grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Title s={ads} />
              <p className="t-lead mt-5 max-w-[46ch] text-body">{keep(ads.summary)}</p>
              <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {ads.items.slice(0, 4).map((i) => (
                  <div key={i.title} className="border-t-2 border-ink pt-3.5"><dt className="font-[560]">{i.title}</dt><dd className="t-small mt-1 text-body">{i.text}</dd></div>
                ))}
              </dl>
              <More s={ads} />
            </div>
            <div className="unmask lg:col-span-5"><WorkVisual name={ads.visual} /></div>
          </div>
        </div>
      ) : null}

      {/* Operations: the daily list */}
      {ops ? (
        <div className="bg-[#d3def9]">
          <div className="wrap band-tight grid items-end gap-x-20 gap-y-12 lg:grid-cols-12">
            <WorkVisual name={ops.visual} className="lg:col-span-6" />
            <div className="lg:col-span-6">
              <Title s={ops} />
              <p className="t-lead mt-5 max-w-[46ch] text-[#36436a]">{keep(ops.summary)}</p>
              <Items items={ops.items} className="mt-7 columns-1 gap-x-10 space-y-1.5 sm:columns-2" />
              <More s={ops} />
            </div>
          </div>
        </div>
      ) : null}

      {more.length ? (
        <div className="bg-white">
          <ul className="wrap band-tight grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((s) => <li key={s.slug} className="border-t-2 border-ink pt-4"><H className="t-h3"><Link href={`/services/${s.slug}`} className="hover:text-volt">{s.name}</Link></H><p className="t-body mt-2 text-body">{s.line}</p></li>)}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

/** Why Alpha: the usual set-up drawn above ours, then the reasons in plain sentences. */
export function WhyAlpha() {
  const jobs = ["Store", "Listings", "Systems", "Ads", "Orders"];
  return (
    <section className="bg-white">
      <div className="wrap band">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-7">{sectionCopy.whyUs.title}</h2>
          <p className="t-lead self-end text-body lg:col-span-5">{sectionCopy.whyUs.description}</p>
        </div>
        <div className="mt-14 lg:mt-20" role="img" aria-label="Usual set-up: five suppliers with a gap between each. With Alpha: one continuous line through the same five jobs.">
          <div className="grid grid-cols-5 gap-3 text-[0.8125rem] text-body sm:gap-8 sm:text-[0.9375rem]">{jobs.map((j) => <span key={j}>{j}</span>)}</div>
          <div className="mt-3 grid grid-cols-5 gap-3 sm:gap-8">{jobs.map((j) => <span key={j} className="h-9 rounded-[5px] bg-mist sm:h-12" />)}</div>
          <p className="t-small mt-2 text-body">The usual set-up: five suppliers, four gaps</p>
          <div className="grow-x mt-7 h-9 rounded-[5px] bg-volt sm:h-12" />
          <p className="t-small mt-2 font-[540]">Alpha: one team, no gaps</p>
        </div>
        <dl className="mt-16 gap-x-20 lg:mt-24 lg:columns-2">
          {whyUs.map((r) => (
            <div key={r.slug} className="break-inside-avoid border-t border-line py-6">
              <dt className="t-h3">{r.title}</dt>
              <dd className="t-body mt-2 max-w-[52ch] text-body">{r.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Two large pieces of work, offset. Everything that is not a client project says so. */
export function WorkFeature({ limit = 2 }: { limit?: number }) {
  const list = projects.slice(0, limit);
  if (!list.length) return null;
  return (
    <section className="bg-mist">
      <div className="wrap band">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
          <h2 className="t-d2 lg:col-span-6">{sectionCopy.caseStudies.title}</h2>
          <p className="t-lead self-end text-body lg:col-span-5 lg:col-start-8">{sectionCopy.caseStudies.description}</p>
        </div>
        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {list.map((p, i) => <ProjectRow key={p.slug} index={i} project={p} />)}
        </div>
        <Link href="/portfolio" className="wire mt-16 inline-block">All work</Link>
      </div>
    </section>
  );
}

export function ProjectRow({ project: p, index: i, as: H = "h3" }: { project: (typeof projects)[number]; index: number; as?: "h2" | "h3" }) {
  const flip = i % 2 === 1;
  return (
    <article className="group relative grid items-end gap-x-14 gap-y-8 lg:grid-cols-12">
      <div className={cn("unmask lg:col-span-8", flip && "lg:order-2")}><ProjectVisual project={p} /></div>
      <div className={cn("lg:col-span-4", flip && "lg:order-1")}>
        <p className="t-small text-body">{p.kind === "Client project" ? p.client || "Client project" : p.kind}</p>
        <H className="t-h2 mt-3"><Link href={`/portfolio/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-volt">{p.title}</Link></H>
        <p className="t-body mt-4 text-body">{p.excerpt}</p>
        <p className="t-small mt-5 font-[540]">{p.area}</p>
      </div>
    </article>
  );
}

/** The five steps climb: each one stands on the step before it. */
export function Approach({ tone = "paper" }: { tone?: "paper" | "white" }) {
  return (
    <section className={tone === "white" ? "bg-white" : "bg-paper"}>
      <div className="wrap band">
        <h2 className="t-h2 max-w-[18ch]">{sectionCopy.approach.title}</h2>
        {sectionCopy.approach.description ? <p className="t-lead mt-5 max-w-[50ch] text-body">{sectionCopy.approach.description}</p> : null}
        <ol className="climb mt-12 lg:mt-0" style={{ "--n": processSteps.length } as React.CSSProperties}>
          {processSteps.map((s, i) => (
            <li key={s.slug} style={{ "--i": i } as React.CSSProperties} className="climb-step">
              <div className="climb-text">
                <p className="num text-[0.9375rem] font-[560] text-volt">{s.number}</p>
                <h3 className="t-h3 mt-1.5">{s.title}</h3>
                <p className="t-small mt-2.5 text-body">{s.description}</p>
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
              <blockquote className="t-h3 !font-[480]">{t.quote}</blockquote>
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
    <section className="bg-white">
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
