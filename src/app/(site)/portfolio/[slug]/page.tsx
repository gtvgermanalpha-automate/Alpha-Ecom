import "@/styles/company.css";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projects } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { CTA } from "@/components/sections/cta";
import { PageTop } from "@/components/sections/page-top";
import { serviceFilm } from "@/components/sections/service-scenes";
import { Sized } from "@/components/shared/sized";
import { WorkVisual } from "@/components/visuals";
import { RichInline } from "@/components/shared/rich-text";
import { ArticleBody } from "@/components/shared/article-body";
import { plainInline } from "@/lib/inline-text";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = p.kind === "Client project" ? p.title : `${p.title} (Concept)`;
  const description = plainInline(p.excerpt);
  return { title, description, alternates: { canonical: `/portfolio/${slug}` }, ...shareMeta(`/portfolio/${slug}`, title, description) };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const real = p.kind === "Client project";
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const scene = p.visual === "Picture" ? null : serviceFilm[p.visual];
  const nextScene = next.visual === "Picture" ? serviceFilm.Storefront : serviceFilm[next.visual];
  const picture = p.visual === "Picture" && p.image?.startsWith("/") ? p.image : null;

  return (
    <Sized page="caseStudies">
      <PageTop
        title={p.title}
        intro={p.excerpt}
        crumbs={[{ label: "Work", href: "/portfolio" }, { label: p.title }]}
        tone="stone"
        film={scene?.film}
        focus={scene?.focus}
      >
        <p className="t-small rounded-full bg-white px-4 py-2 font-[560] text-ink">{real ? p.client || "Client project" : "Concept demonstration, not a client project"}</p>
      </PageTop>

      <section className="after-top sheet-top z-10 bg-paper">
        <div className="wrap band">
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-3 lg:pt-3">Objective</h2>
            <p className="ink-in t-d2 !leading-[1.06] lg:col-span-9"><span><RichInline text={keep(p.objective)} /></span></p>
          </div>
          <dl className="mt-14 grid gap-x-16 gap-y-8 lg:mt-20 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:col-start-4"><dt className="t-small text-body">Type of work</dt><dd className="t-h3 mt-1.5">{p.area}</dd></div>
            {p.stack.length ? <div className="lg:col-span-5"><dt className="t-small text-body">Built with</dt><dd><ul className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full bg-white px-4 py-2 font-[520]">{s}</li>)}</ul></dd></div> : null}
          </dl>
        </div>
      </section>

      <section className="on-stone bg-sage text-ink">
        <div className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-3 lg:pt-2">What makes it hard</h2>
          <p className="co-read t-h2 !leading-[1.16] lg:col-span-9"><span><RichInline text={keep(p.challenge)} /></span></p>
        </div>
      </section>

      <section className="lit sheet-top z-10 bg-sky">
        <div className="wrap band">
          <h2 className="t-d1">{real ? "What we built" : "What we would build"}</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-12 xl:gap-x-24">
            <div className="lg:col-span-7">
              <div className="hold frame flex items-center bg-stone p-5 py-10 sm:p-12">
                {picture ? null : <Film name="over" fill sizes="58vw" focus="70% 50%" />}
                {picture ? <Image src={picture} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" /> : null}
                {picture ? <div className="aspect-[4/3] w-full" /> : <WorkVisual name={p.visual === "Picture" ? "Storefront" : p.visual} className="relative mx-auto w-full max-w-[38rem]" />}
              </div>
            </div>
            <ol className="lg:col-span-5">
              {p.solution.map((s, i) => (
                <li key={s.title} className="reason flex flex-col justify-center border-t border-ink-line py-9 first:border-0 lg:min-h-[52svh] lg:border-0 lg:py-0">
                  <span className="num font-display text-[1.375rem] font-[500] text-silver">{i + 1}</span>
                  <h3 className="t-h2 mt-2">{s.title}</h3>
                  <p className="t-lead mt-4 max-w-[40ch] text-body-dark"><RichInline text={s.text} /></p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {p.body?.length ? (
        <section className="bg-paper"><div className="wrap pt-[var(--band)]"><div className="prose-body max-w-[46rem]"><ArticleBody blocks={p.body} /></div></div></section>
      ) : null}

      <section className="bg-paper">
        <div className="wrap band">
          {real && p.results.length ? (
            <>
              <h2 className="t-d1">What changed</h2>
              <dl className="mt-12 flex flex-wrap gap-x-20 gap-y-10">{p.results.map((r) => <div key={r.label} className="flex flex-col-reverse"><dt className="t-lead mt-3 text-body">{r.label}</dt><dd className="num t-d1">{r.value}</dd></div>)}</dl>
            </>
          ) : (
            <>
              <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-12">
                <h2 className="t-d1 lg:col-span-7">What we would measure</h2>
                <p className="t-lead max-w-[40ch] text-body lg:col-span-5">There are no results to show for a concept. These are the numbers that would tell us it works.</p>
              </div>
              <ul className="mt-12 lg:mt-16">
                {p.measures.map((m) => <li key={m} className="ink-in t-d2 border-t-2 border-ink py-7 lg:py-10"><span>{m}</span></li>)}
              </ul>
            </>
          )}
        </div>
      </section>

      <Link href={`/portfolio/${next.slug}`} className="on-stone group sheet-top z-10 flex min-h-[72svh] items-end overflow-clip bg-stone text-ink">
        <Film name={nextScene.film} fill focus={nextScene.focus} className="transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.04]" />
        <span className="absolute inset-0 bg-[linear-gradient(15deg,rgb(203_216_228/.95)_12%,rgb(203_216_228/0)_66%)]" aria-hidden />
        <span className="wrap relative block pb-[calc(3rem+var(--round))] pt-40">
          <span className="t-lead block">{next.kind === "Client project" ? "Next project" : "Next concept"}</span>
          <span className="t-d1 mt-2 block max-w-[14ch]">{keep(next.title)}</span>
        </span>
      </Link>
      <CTA />
    </Sized>
  );
}
