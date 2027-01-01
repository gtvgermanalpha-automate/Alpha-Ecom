import "@/styles/company.css";

import Link from "next/link";

import { slugify } from "@/lib/cms/limits";
import { fullAddress, siteConfig } from "@/lib/site";
import { PageTop } from "@/components/sections/page-top";
import { ReadingRail } from "@/components/shared/reading-rail";
import { Sized } from "@/components/shared/sized";
import { RichInline } from "@/components/shared/rich-text";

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
      out.push(<ul key={out.length}>{items.map((item, j) => <li key={j}><RichInline text={item} /></li>)}</ul>);
    } else {
      out.push(<p key={out.length}><RichInline text={blocks[i++]} /></p>);
    }
  }
  return <>{out}</>;
}

/** Shared layout for the Privacy Policy and Terms & Conditions (text comes from the dashboard). */
export function LegalPage({ banner, doc }: { banner: LegalBanner; doc: LegalDoc }) {
  const sections = doc.sections.map((s, i) => ({ ...s, id: slugify(s.title) || `section-${i + 1}` }));
  return (
    <Sized page="legal">
      <PageTop title={banner.title} intro={banner.description} crumbs={[{ label: banner.title }]} tone="stone">
        <p className="t-small rounded-full bg-ink px-4 py-2 font-[520] text-white">Last updated {doc.updated}</p>
      </PageTop>
      <section className="after-top sheet-top bg-paper">
        <div className="wrap grid gap-x-16 pb-[var(--band)] pt-12 lg:grid-cols-12 lg:pt-24">
          <aside className="lg:col-span-4"><ReadingRail parts={sections.map((s) => ({ id: s.id, text: s.title }))} of="legal-text" title="On this page" /></aside>
          <article className="min-w-0 max-w-[46rem] lg:col-span-8 xl:col-span-7 xl:col-start-6">
            <div id="legal-text">
              {sections.map((s, i) => (
                <section key={s.id} className="prose-body mt-16 border-t border-line pt-10 first:mt-0 first:border-0 first:pt-0">
                  <h2 id={s.id} className="!mt-0"><span className="num text-[var(--strong)]">{i + 1}. </span>{s.title}</h2>
                  <LegalBody blocks={s.body} />
                </section>
              ))}
            </div>
            <p className="t-small mt-16 border-t-2 border-ink pt-5 text-body">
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
