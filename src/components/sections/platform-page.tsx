import Image from "next/image";
import Link from "next/link";

import { type Marketplace, type ServiceSection, platforms } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { RichInline } from "@/components/shared/rich-text";
import { CTA } from "@/components/sections/cta";
import { Questions } from "@/components/sections/home-sections";
import { PageTop } from "@/components/sections/page-top";

const lines = (text?: string) => (text ?? "").split(/\r?\n/).map((p) => p.trim()).filter(Boolean);

function Paragraphs({ text, className }: { text?: string; className?: string }) {
  return lines(text).map((p) => <p key={p} className={className}><RichInline text={p} /></p>);
}

function Close({ section: s, dark }: { section: ServiceSection; dark?: boolean }) {
  if (!s.outro?.trim() && !s.ctaLabel?.trim()) return null;
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-x-14 gap-y-6">
      <div className="max-w-[62ch] space-y-3"><Paragraphs text={s.outro} className={cn("t-body", dark ? "text-body-dark" : "text-body")} /></div>
      {s.ctaLabel?.trim() ? <ButtonLink href={s.ctaHref?.trim() || "/contact"} look={dark ? "volt" : "ink"}>{s.ctaLabel}</ButtonLink> : null}
    </div>
  );
}

const Head = ({ s, dark }: { s: ServiceSection; dark?: boolean }) => (
  <div className="grid gap-x-16 gap-y-5 lg:grid-cols-12">
    <h2 className="t-h2 lg:col-span-6">{s.title.trim()}</h2>
    <div className="space-y-4 lg:col-span-6"><Paragraphs text={s.intro} className={cn("t-body", dark ? "text-body-dark" : "text-body")} /></div>
  </div>
);

/** One dashboard section, in the layout the editor picked. */
function Block({ section: s, i }: { section: ServiceSection; i: number }) {
  const style = (s.style || "Cards").toLowerCase();
  const items = s.items ?? [];
  const bg = i % 2 ? "bg-paper" : "bg-white";

  if (style === "steps") {
    return (
      <section className="on-dark bg-ink text-white">
        <div className="wrap band">
          <Head s={s} dark />
          <ol className="mt-14 grid gap-x-10 gap-y-11 sm:grid-cols-2 lg:flex">
            {items.map((item, n) => (
              <li key={item.title} className="group/step relative flex-1 pt-9">
                <span className="absolute left-0 top-0 h-1 w-[calc(100%+2.5rem)] bg-ink-line group-last/step:w-full max-lg:w-full" aria-hidden><span className="grow-x block h-full bg-sky" /></span>
                <span className="num absolute -top-3 left-0 grid size-7 place-items-center rounded-full bg-sky text-[0.875rem] font-[620] text-ink">{n + 1}</span>
                <h3 className="t-h4">{item.title}</h3>
                {item.text?.trim() ? <p className="t-small mt-2 text-body-dark"><RichInline text={item.text} /></p> : null}
              </li>
            ))}
          </ol>
          <Close section={s} dark />
        </div>
      </section>
    );
  }
  if (style === "text") {
    return (
      <section className={bg}>
        <div className="wrap band-tight"><Head s={s} /><Close section={s} /></div>
      </section>
    );
  }
  if (style === "table") {
    const columns = (s.tableColumns ?? []).filter((c) => c.trim());
    const rows = (s.tableRows ?? []).filter((r) => r.label?.trim());
    return (
      <section className={bg}>
        <div className="wrap band">
          <Head s={s} />
          {columns.length > 1 && rows.length ? <ComparisonTable caption={s.title} columns={columns} rows={rows} className="mt-12" /> : null}
          <Close section={s} />
        </div>
      </section>
    );
  }
  if (style === "list") {
    return (
      <section className="bg-volt-soft">
        <div className="wrap band grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="t-h2">{s.title.trim()}</h2>
              <div className="mt-5 space-y-4"><Paragraphs text={s.intro} className="t-body text-[#36436a]" /><Paragraphs text={s.outro} className="t-body text-[#36436a]" /></div>
              {s.ctaLabel?.trim() ? <ButtonLink href={s.ctaHref?.trim() || "/contact"} look="ink" className="mt-8">{s.ctaLabel}</ButtonLink> : null}
            </div>
          </div>
          <ul className="lg:col-span-7">
            {items.map((item) => (
              <li key={item.title} className="border-t border-[#aebfee] py-6 last:border-b">
                <h3 className="t-h3">{item.title}</h3>
                {item.text?.trim() ? <p className="t-body mt-2 text-[#36436a]"><RichInline text={item.text} /></p> : null}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section className={bg}>
      <div className="wrap band">
        <Head s={s} />
        <dl className={cn("mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2", items.length !== 4 && items.length !== 2 && "lg:grid-cols-3")}>
          {items.map((item) => (
            <div key={item.title} className="border-t-2 border-ink pt-4">
              <dt className="t-h4">{item.title}</dt>
              {item.text?.trim() ? <dd className="t-body mt-2 text-body"><RichInline text={item.text} /></dd> : null}
            </div>
          ))}
        </dl>
        <Close section={s} />
      </div>
    </section>
  );
}

/** Page of a platform (Shopify, eBay, OnBuy...) or an SEO service. All text comes from the dashboard. */
export function PlatformPage({ page: m }: { page: Marketplace }) {
  const intro = (m.intro ?? []).filter((p) => p.trim());
  const sections = (m.sections ?? []).filter((s) => s.title?.trim());
  const faqs = (m.faqs ?? []).filter((f) => f.question?.trim() && f.answer?.trim());
  const heading = m.heroTitle?.trim() || `${m.name} Store Creation & Management`;
  const isPlatform = m.menuColumn === "Left";
  const others = platforms.filter((p) => p.slug !== m.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: heading,
    description: m.seoDescription?.trim() || m.description,
    url: `${siteConfig.url}/services/${m.slug}`,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: ["US", "GB", "AE"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageTop
        title={heading}
        intro={m.blurb}
        crumbs={[isPlatform ? { label: "Platforms", href: "/platforms" } : { label: "Services", href: "/services" }, { label: m.name }]}
        tone="mist"
        aside={isPlatform ? <PlatformHub page={m} others={others} /> : undefined}
      >
        <ButtonLink href="/contact">{m.ctaLabel?.trim() || "Book a free consultation"}</ButtonLink>
      </PageTop>

      <section className="bg-white">
        <div className="wrap band grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-6">{m.overviewTitle?.trim() || `Your ${m.name} channel, run end to end`}</h2>
          <div className="space-y-5 lg:col-span-6">
            {(intro.length ? intro : [m.description]).map((p, i) => <p key={p} className={i === 0 ? "t-lead" : "t-body text-body"}><RichInline text={p} /></p>)}
          </div>
        </div>
      </section>

      {sections.length ? sections.map((s, i) => <Block key={s.title} section={s} i={i + 1} />) : m.features.length ? (
        <Block i={1} section={{ title: `What we handle on ${m.name}`, intro: m.description, items: m.features.map((f) => ({ title: f })) }} />
      ) : null}

      <Questions items={faqs} title={m.faqTitle?.trim() || "Common questions"} description="" structured tone={sections.length % 2 ? "white" : "paper"} />
      <CTA title={m.ctaTitle?.trim()} description={m.ctaDescription?.trim()} />
    </>
  );
}

/** The platform in the middle of the channels it can be connected to. */
function PlatformHub({ page: m, others }: { page: Marketplace; others: Marketplace[] }) {
  const spots = [[12, 16], [88, 16], [9, 62], [91, 62], [50, 91]];
  return (
    <div className="relative mx-auto aspect-[1.25] w-full max-w-[34rem]">
      <svg viewBox="0 0 100 80" className="absolute inset-0 size-full" fill="none" aria-hidden>
        {["M50 40H34L22 28V12.8H12", "M50 40H66L78 28V12.8H88", "M50 40H30L20.4 49.6H9", "M50 40H70L79.6 49.6H91", "M50 40V72.8"].map((d) => (
          <path key={d} d={d} pathLength={1} className="hub-line" stroke="var(--volt)" strokeWidth="0.7" />
        ))}
      </svg>
      <span className="panel panel-lift absolute left-1/2 top-1/2 h-[40%] w-[36%] -translate-x-1/2 -translate-y-1/2">
        <Image src={m.logo} alt={`${m.name} logo`} fill sizes="200px" priority className="object-contain p-[14%]" />
      </span>
      {others.slice(0, 5).map((o, i) => (
        <Link key={o.slug} prefetch={false} href={`/services/${o.slug}`} aria-label={o.name} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }} className="panel absolute h-[20%] w-[22%] -translate-x-1/2 -translate-y-1/2 transition-shadow hover:shadow-[0_0_0_3px_var(--volt)]">
          <Image src={o.logo} alt="" fill sizes="110px" className="object-contain p-[11%]" />
        </Link>
      ))}
    </div>
  );
}
