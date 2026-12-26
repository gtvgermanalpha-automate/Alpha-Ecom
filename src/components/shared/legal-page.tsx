import Link from "next/link";

import { siteConfig, fullAddress } from "@/lib/site";
import { PageHero } from "@/components/sections/page-hero";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks, bodyHeadings } from "@/components/shared/article-body";
import { Contents } from "@/components/knowledge/contents";

export type LegalSection = {
  title: string;
  /** Ordered blocks: a line starting with "- " is a bullet, anything else is a paragraph. */
  body: string[];
};

export type LegalDoc = { updated: string; sections: LegalSection[] };
export type LegalBanner = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  poster?: string;
};

const link =
  "text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent-ink";

/** Shared layout for the Privacy Policy and Terms & Conditions pages (content comes from the CMS). */
export function LegalPage({ banner, doc }: { banner: LegalBanner; doc: LegalDoc }) {
  // Each section's title becomes a heading of one long text, as in an article.
  const blocks = doc.sections.flatMap((s) => [`## ${s.title}`, ...bodyBlocks(s.body)]);
  const phone = siteConfig.phone.trim();

  return (
    <Sized page="legal">
      <PageHero
        eyebrow={banner.eyebrow}
        title={banner.title}
        description={banner.description}
        breadcrumbs={[{ label: banner.title }]}
        layout="plain"
        cta={null}
      >
        {doc.updated ? <p className="text-ink-soft">Last updated {doc.updated}</p> : null}
      </PageHero>

      <section className="bg-background">
        <div className="longread">
          <div>
            <div className="lg:sticky lg:top-24 lg:-mx-1 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:px-1">
              <Contents label="On this page" entries={bodyHeadings(blocks)} />
            </div>
          </div>

          <div className="legal-text min-w-0">
            <div className="reading">
              <ArticleBody blocks={blocks} />
            </div>

            <div className="mt-20 max-w-[41rem] space-y-3 border-t border-line-strong pt-8 leading-relaxed text-ink-soft">
              <p>
                Questions? Email{" "}
                <a href={`mailto:${siteConfig.email}`} className={link}>
                  {siteConfig.email}
                </a>
                {phone ? (
                  <>
                    {" "}or call{" "}
                    <a href={`tel:${siteConfig.phoneHref}`} className={link}>
                      {phone}
                    </a>
                  </>
                ) : null}
                .
              </p>
              {fullAddress ? <p>Head office: {fullAddress}</p> : null}
              <p>
                This document is provided by {siteConfig.legalName}. See also our{" "}
                <Link href="/privacy-policy" className={link}>
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms-and-conditions" className={link}>
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </Sized>
  );
}
