import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { projects } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { CTA } from "@/components/sections/cta";
import { PageTop } from "@/components/sections/page-top";
import { ProjectVisual } from "@/components/sections/project-visual";
import { Sized } from "@/components/shared/sized";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = p.kind === "Client project" ? p.title : `${p.title} (Concept)`;
  return { title, description: p.excerpt, alternates: { canonical: `/portfolio/${slug}` }, ...shareMeta(`/portfolio/${slug}`, title, p.excerpt) };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const real = p.kind === "Client project";
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <Sized page="caseStudies">
      <PageTop title={p.title} intro={p.excerpt} crumbs={[{ label: "Work", href: "/portfolio" }, { label: p.title }]}>
        <p className="t-small rounded-md bg-mist px-3.5 py-2 font-[540]">{real ? p.client || "Client project" : "Concept demonstration, not a client project"}</p>
      </PageTop>
      <div className="bg-paper"><div className="wrap"><ProjectVisual project={p} tall /></div></div>
      <section className="bg-paper">
        <div className="wrap band grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-h2">Objective</h2>
            <p className="t-lead mt-5 text-body">{p.objective}</p>
            <h2 className="t-h2 mt-14">What makes it hard</h2>
            <p className="t-lead mt-5 text-body">{p.challenge}</p>
          </div>
          <dl className="self-start lg:col-span-4 lg:col-start-9">
            <dt className="t-small text-body">Type of work</dt><dd className="t-h4 mt-1">{p.area}</dd>
            {p.stack.length ? <><dt className="t-small mt-8 text-body">Built with</dt><dd><ul className="t-h4 mt-1 space-y-1">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></dd></> : null}
          </dl>
        </div>
      </section>
      <section className="on-dark bg-ink text-white">
        <div className="wrap band">
          <h2 className="t-d2">{real ? "What we built" : "What we would build"}</h2>
          <ol className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {p.solution.map((s, i) => (
              <li key={s.title} className="border-t-[3px] border-sky pt-5"><h3 className="t-h3">{i + 1}. {s.title}</h3><p className="t-body mt-3 text-body-dark">{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-white">
        <div className="wrap band-tight grid gap-x-16 gap-y-8 lg:grid-cols-12">
          {real && p.results.length ? (
            <>
              <h2 className="t-h2 lg:col-span-5">What changed</h2>
              <dl className="flex flex-wrap gap-x-14 gap-y-8 lg:col-span-7">{p.results.map((r) => <div key={r.label} className="flex flex-col-reverse"><dt className="t-small mt-1 text-body">{r.label}</dt><dd className="num t-d2">{r.value}</dd></div>)}</dl>
            </>
          ) : (
            <>
              <div className="lg:col-span-5"><h2 className="t-h2">What we would measure</h2><p className="t-body mt-4 max-w-[40ch] text-body">There are no results to show for a concept. These are the numbers that would tell us it works.</p></div>
              <ul className="lg:col-span-7">{p.measures.map((m) => <li key={m} className="t-h3 border-t border-line py-5 font-[540] last:border-b">{m}</li>)}</ul>
            </>
          )}
        </div>
      </section>
      <Link href={`/portfolio/${next.slug}`} className="group block bg-mist">
        <span className="wrap flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-12 lg:py-16"><span className="t-small text-body">Next</span><span className="t-d2 font-[560] group-hover:text-volt">{next.title}</span></span>
      </Link>
      <CTA />
    </Sized>
  );
}
