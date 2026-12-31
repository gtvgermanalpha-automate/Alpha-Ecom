import Link from "next/link";

import { slugify } from "@/lib/cms/limits";
import { fullAddress, siteConfig } from "@/lib/site";
import { PageTop } from "@/components/sections/page-top";
import { Sized } from "@/components/shared/sized";

export type LegalSection = {
  title: string;
  /** Ordered blocks: a line starting with "- " is a bullet, anything else is a paragraph. */
  body: string[];
};
export type LegalDoc = { updated: string; sections: LegalSection[] };
export type LegalBanner = { title: string; description: string };

/** Group consecutive "- " lines into bullet lists; everything else is a paragraph. */
function LegalBody({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    if (blocks[i].startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) items.push(blocks[i++].slice(2));
      out.push(<ul key={out.length} className="t-body mt-4 list-disc space-y-2 pl-5 text-body marker:text-volt">{items.map((item, j) => <li key={j} className="pl-1">{item}</li>)}</ul>);
    } else {
      out.push(<p key={out.length} className="t-body mt-4 text-body">{blocks[i++]}</p>);
    }
  }
  return <>{out}</>;
}

/** Shared layout for the Privacy Policy and Terms & Conditions (text comes from the dashboard). */
export function LegalPage({ banner, doc }: { banner: LegalBanner; doc: LegalDoc }) {
  const sections = doc.sections.map((s, i) => ({ ...s, id: slugify(s.title) || `section-${i + 1}` }));
  return (
    <Sized page="legal">
      <PageTop title={banner.title} intro={banner.description} crumbs={[{ label: banner.title }]} tone="mist" />
      <section className="bg-white">
        <div className="wrap band-tight grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="no-bar lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto">
              <p className="t-small text-body">Last updated {doc.updated}</p>
              <nav aria-label="On this page" className="mt-5">
                <ol>{sections.map((s, i) => <li key={s.id}><a href={`#${s.id}`} className="t-small flex gap-3 py-1.5 text-body hover:text-volt"><span className="num w-5 shrink-0">{i + 1}.</span>{s.title}</a></li>)}</ol>
              </nav>
            </div>
          </aside>
          <article className="max-w-[46rem] lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.id} className={i ? "mt-12" : undefined}><h2 id={s.id} className="t-h3">{i + 1}. {s.title}</h2><LegalBody blocks={s.body} /></section>
            ))}
            <p className="t-small mt-14 border-t border-line pt-6 text-body">
              This document is provided by {siteConfig.legalName}{fullAddress ? `, ${fullAddress}` : ""}. Questions: <a href={`mailto:${siteConfig.email}`} className="rich-link">{siteConfig.email}</a>
              {siteConfig.phone ? <> or <a href={`tel:${siteConfig.phoneHref}`} className="rich-link">{siteConfig.phone}</a></> : null}. See also our{" "}
              <Link href="/privacy-policy" className="rich-link">Privacy Policy</Link> and <Link href="/terms-and-conditions" className="rich-link">Terms &amp; Conditions</Link>.
            </p>
          </article>
        </div>
      </section>
    </Sized>
  );
}
