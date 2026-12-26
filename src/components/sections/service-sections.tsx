import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { ServiceItem, ServiceSection } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { serviceIconFor } from "@/lib/service-icons";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { Reveal } from "@/components/shared/reveal";
import { plainInline, RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

type Tone = "white" | "luster-strong";

function SectionButton({ label, href }: { label?: string; href?: string }) {
  if (!label?.trim()) return null;
  return (
    <Button asChild size="lg">
      <Link href={href?.trim() || "/contact"}>
        {label} <ArrowRight className="size-4" />
      </Link>
    </Button>
  );
}

/** A real screenshot in a browser-style window frame. */
export function ScreenshotFrame({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 36rem, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-card ring-1 ring-black/5",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-luster-50 px-4 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#fc605c]" />
        <span className="size-2.5 rounded-full bg-[#fdbc40]" />
        <span className="size-2.5 rounded-full bg-[#34c749]" />
      </div>
      <Image src={src} alt={alt} width={800} height={460} sizes={sizes} className="h-auto w-full" />
    </figure>
  );
}

/** The section's screenshot, centred between the heading and its points. */
function SectionImage({ section, className }: { section: ServiceSection; className?: string }) {
  if (!section.image?.trim()) return null;
  return (
    <Reveal className={cn("mx-auto mb-14 max-w-3xl", className)}>
      <ScreenshotFrame src={section.image} alt={section.imageAlt?.trim() || ""} sizes="(min-width: 1024px) 48rem, 100vw" />
    </Reveal>
  );
}

/** Small icon for a point: chosen in the CMS, or guessed from its title. */
function ItemIcon({ item }: { item: ServiceItem }) {
  return <Icon name={serviceIconFor(item.title, item.icon)} className="size-5" strokeWidth={2.25} />;
}

/** Closing line + optional button shown under a centred section. */
function SectionFooter({ section }: { section: ServiceSection }) {
  if (!section.outro?.trim() && !section.ctaLabel?.trim()) return null;
  return (
    <Reveal className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-6 text-center">
      {(section.outro ?? "")
        .split(/\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => (
          <p key={p} className="text-lg leading-relaxed text-muted-foreground">
            <RichInline text={p} />
          </p>
        ))}
      <SectionButton label={section.ctaLabel} href={section.ctaHref} />
    </Reveal>
  );
}

/** A point's text. Its own links sit above the title's link, which covers the whole card. */
function ItemText({ item, className }: { item: ServiceItem; className: string }) {
  if (!item.text?.trim()) return null;
  return (
    <p className={cn("leading-relaxed text-muted-foreground [&_a]:relative [&_a]:z-10", className)}>
      <RichInline text={item.text} />
    </p>
  );
}

/** A point's title; with a link set, the whole card becomes clickable through it. */
function ItemTitle({ item }: { item: ServiceItem }) {
  if (!item.href?.trim()) return <>{item.title}</>;
  return (
    <Link
      href={item.href}
      className="inline-flex items-center gap-2 outline-offset-4 after:absolute after:inset-0 after:rounded-2xl hover:text-habanero-600"
    >
      {item.title}
      <ArrowRight className="size-4 shrink-0" aria-hidden />
    </Link>
  );
}

function CardsSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  const items = section.items ?? [];
  // A short section (up to 4 points, e.g. "why choose us") gets roomier
  // feature cards with cyan icon chips; longer ones stay a compact grid.
  const feature = items.length <= 4;
  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow={section.eyebrow || undefined}
        title={section.title}
        description={section.intro ? <RichInline text={section.intro} /> : undefined}
        className="mb-14"
      />
      <SectionImage section={section} />
      <div
        className={cn(
          "grid gap-6 sm:grid-cols-2",
          !feature && (items.length % 3 === 0 || items.length > 4) ? "lg:grid-cols-3" : ""
        )}
      >
        {items.map((item, i) => (
          <Reveal key={item.title} direction="up" delay={i % 3}>
            <div
              className={cn(
                "relative h-full card-navy card-lift rounded-2xl border border-border bg-surface shadow-soft",
                feature ? "p-7 sm:p-8" : "p-6"
              )}
            >
              <span
                className={cn(
                  "grid place-items-center",
                  feature
                    ? "size-12 rounded-2xl bg-habanero-50 text-habanero-600 ring-1 ring-habanero-100"
                    : "size-10 rounded-xl bg-aster-100 text-aster-700 ring-1 ring-aster-200"
                )}
              >
                <ItemIcon item={item} />
              </span>
              <h3
                className={cn(
                  "mt-4 font-bold leading-snug text-navy",
                  feature ? "text-xl" : "text-lg"
                )}
              >
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} className="mt-2" />
            </div>
          </Reveal>
        ))}
      </div>
      <SectionFooter section={section} />
    </Section>
  );
}

function ListSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal direction="right" className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            {section.eyebrow?.trim() ? <span className="eyebrow">{section.eyebrow}</span> : null}
            <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">{section.title}</h2>
            {section.intro?.trim() ? (
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                <RichInline text={section.intro} />
              </p>
            ) : null}
            {section.outro?.trim() ? (
              <p className="mt-4 leading-relaxed text-muted-foreground">
                <RichInline text={section.outro} />
              </p>
            ) : null}
            {section.image?.trim() ? (
              <div className="mt-8">
                <ScreenshotFrame
                  src={section.image}
                  alt={section.imageAlt?.trim() || ""}
                  sizes="(min-width: 1024px) 26rem, 100vw"
                />
              </div>
            ) : null}
            {section.ctaLabel?.trim() ? (
              <div className="mt-8">
                <SectionButton label={section.ctaLabel} href={section.ctaHref} />
              </div>
            ) : null}
          </div>
        </Reveal>
        <ul className="space-y-4 lg:col-span-7">
          {(section.items ?? []).map((item, i) => (
            <Reveal key={item.title} as="li" direction="up" delay={i % 3}>
              <div className="relative flex items-start gap-4 card-navy card-lift rounded-2xl border border-border bg-surface p-6 shadow-soft">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-aster-100 text-aster-700 ring-1 ring-aster-200">
                  <ItemIcon item={item} />
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-snug text-navy">
                    <ItemTitle item={item} />
                  </h3>
                  <ItemText item={item} className="mt-1.5" />
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function StepsSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  const items = section.items ?? [];
  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow={section.eyebrow || undefined}
        title={section.title}
        description={section.intro ? <RichInline text={section.intro} /> : undefined}
        className="mb-14"
      />
      <SectionImage section={section} />
      <ol
        className={cn(
          "grid gap-6 sm:grid-cols-2",
          items.length === 3 ? "lg:grid-cols-3" : items.length >= 4 ? "lg:grid-cols-4" : ""
        )}
      >
        {items.map((item, i) => (
          <Reveal key={item.title} as="li" direction="up" delay={i % 4} className="relative">
            <div className="h-full card-navy card-lift rounded-2xl border border-border bg-surface p-6 shadow-soft">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-petrol-700 shadow-card">
                <ItemIcon item={item} />
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{item.title}</h3>
              <ItemText item={item} className="mt-2" />
            </div>
            {i < items.length - 1 ? (
              <ArrowRight
                className="absolute top-1/2 -right-[1.35rem] hidden size-5 -translate-y-1/2 text-habanero-600/80 lg:block"
                aria-hidden
              />
            ) : null}
          </Reveal>
        ))}
      </ol>
      <SectionFooter section={section} />
    </Section>
  );
}

/** Paragraphs from a text field: each non-empty line is one paragraph. */
function paragraphs(text?: string): string[] {
  return (text ?? "")
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Heading with plain paragraphs (no cards). */
function TextSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={section.eyebrow || undefined} title={section.title} className="mb-8" />
      <Reveal className="mx-auto max-w-3xl space-y-5 text-center">
        {paragraphs(section.intro).map((p) => (
          <p key={p} className="text-lg leading-relaxed text-muted-foreground">
            <RichInline text={p} />
          </p>
        ))}
      </Reveal>
      <SectionImage section={section} className="mt-10 mb-0" />
      <SectionFooter section={section} />
    </Section>
  );
}

/**
 * Comparison table. It is one real <table> (so search engines read it as a table);
 * below the `md` breakpoint each row turns into a stacked card, with the column
 * name shown above each value through `data-label`.
 */
function TableSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  const columns = (section.tableColumns ?? []).filter((c) => c.trim());
  const rows = (section.tableRows ?? []).filter((r) => r.label?.trim());
  const intro = paragraphs(section.intro);

  return (
    <Section tone={tone}>
      <SectionHeading eyebrow={section.eyebrow || undefined} title={section.title} className="mb-8" />
      {intro.length ? (
        <Reveal className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
          {intro.map((p) => (
            <p key={p} className="text-lg leading-relaxed text-muted-foreground">
              <RichInline text={p} />
            </p>
          ))}
        </Reveal>
      ) : null}

      {columns.length > 1 && rows.length ? (
        <Reveal direction="up">
          <ComparisonTable caption={section.title} columns={columns} rows={rows} />
        </Reveal>
      ) : null}

      <SectionFooter section={section} />
    </Section>
  );
}

/** One CMS-defined content section of a service page, in the layout the editor picked. */
export function ServiceContentSection({ section, tone }: { section: ServiceSection; tone: Tone }) {
  const style = (section.style || "Cards").toLowerCase();
  if (style === "list") return <ListSection section={section} tone={tone} />;
  if (style === "steps") return <StepsSection section={section} tone={tone} />;
  if (style === "table") return <TableSection section={section} tone={tone} />;
  if (style === "text") return <TextSection section={section} tone={tone} />;
  return <CardsSection section={section} tone={tone} />;
}

/** FAQ accordion for a service page, with FAQPage structured data for search engines. */
export function ServiceFaq({
  title,
  faqs,
  tone,
}: {
  title: string;
  faqs: { question: string; answer: string }[];
  tone: Tone;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainInline(f.answer) },
    })),
  };
  return (
    <Section tone={tone} id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SectionHeading eyebrow="FAQ" title={title} className="mb-12" />
      {faqs.length >= 6 ? (
        // A long list splits into two columns, so the section stays shallow.
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {[faqs.slice(0, Math.ceil(faqs.length / 2)), faqs.slice(Math.ceil(faqs.length / 2))].map(
            (half, i) => (
              <Reveal key={i} delay={i}>
                <Accordion
                  type="single"
                  collapsible
                  className="rounded-2xl border border-border bg-surface px-6"
                >
                  {half.map((faq) => (
                    <AccordionItem key={faq.question} value={faq.question}>
                      <AccordionTrigger>{faq.question}</AccordionTrigger>
                      <AccordionContent className="sized-text">
                        <RichInline text={faq.answer} />
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Reveal>
            ),
          )}
        </div>
      ) : (
        <Reveal className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="rounded-2xl border border-border bg-surface px-6">
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent className="sized-text">
                        <RichInline text={faq.answer} />
                      </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      )}
    </Section>
  );
}
