import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";

import { categories, categoryOf, marketplaces, serviceCopy } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { GrowthChart } from "@/components/shared/growth-chart";
import { Sized } from "@/components/shared/sized";
import { ScreenshotFrame,
  ServiceContentSection,
  ServiceFaq,
} from "@/components/sections/service-sections";
import { proofFor, ServiceProof } from "@/components/sections/service-proof";
import { ArticleBody, bodyBlocks } from "@/components/shared/article-body";
import { RichInline } from "@/components/shared/rich-text";
import { plainInline } from "@/lib/inline-text";

// Per-service header photo (also the still frame behind the service's clip).
const IMAGES: Record<string, string> = {
  amazon: "/images/case-home.jpg",
  ebay: "/images/case-vintage.jpg",
  etsy: "/images/case-handmade.jpg",
  onbuy: "/images/case-warehouse.jpg",
  "tiktok-shop": "/images/case-beauty.jpg",
  shopify: "/images/case-tech.jpg",
  "automation-workflows": "/images/service-automation-workflows.jpg",
  "web-development": "/images/service-web-development.jpg",
  "ai-agents": "/images/service-ai-agents.jpg",
  "mobile-app-development": "/images/service-mobile-app-development.jpg",
  "custom-software": "/images/service-custom-software.jpg",
};
// Services without a photo of their own (new ones added in the CMS) use their area's.
const AREA_IMAGES = {
  ecommerce: "/images/case-tech.jpg",
  marketing: "/images/hero-marketing.jpg",
  software: "/images/hero-software.jpg",
};

// Looping clip behind the page banner.
const CLIPS: Record<string, string> = {
  amazon: "/videos/service-amazon.mp4",
  ebay: "/videos/service-ebay.mp4",
  etsy: "/videos/service-etsy.mp4",
  onbuy: "/videos/service-onbuy.mp4",
  "tiktok-shop": "/videos/service-tiktok-shop.mp4",
  shopify: "/videos/service-shopify.mp4",
  "automation-workflows": "/videos/service-automation-workflows.mp4",
  "web-development": "/videos/service-web-development.mp4",
  "ai-agents": "/videos/service-ai-agents.mp4",
  "mobile-app-development": "/videos/service-mobile-app-development.mp4",
  "custom-software": "/videos/service-custom-software.mp4",
};

// First frame of the marketplace clips, shown until the clip plays (the software
// services' photos above already are their clips' first frames).
const POSTERS: Record<string, string> = {
  amazon: "/videos/posters/service-amazon.jpg",
  ebay: "/videos/posters/service-ebay.jpg",
  etsy: "/videos/posters/service-etsy.jpg",
  onbuy: "/videos/posters/service-onbuy.jpg",
  "tiktok-shop": "/videos/posters/service-tiktok-shop.jpg",
  shopify: "/videos/posters/service-shopify.jpg",
};
// Services without a clip of their own (new ones added in the CMS) use their area's.
// The area clips' first frames are the area photos, except the e-commerce one.
const AREA_POSTERS: Partial<Record<keyof typeof AREA_IMAGES, string>> = {
  ecommerce: "/videos/posters/hero-ecommerce-hd.jpg",
};
const AREA_CLIPS = {
  ecommerce: "/videos/hero-ecommerce-hd.mp4",
  marketing: "/videos/hero-marketing.mp4",
  software: "/videos/hero-software.mp4",
};

export function generateStaticParams() {
  return marketplaces.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) return {};
  const title = m.seoTitle?.trim() || serviceCopy(m).heroTitle;
  const description = m.seoDescription?.trim() || plainInline(m.description);
  return {
    title,
    description,
    alternates: { canonical: `/services/${m.slug}` },
    ...shareMeta(`/services/${m.slug}`, title, description),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = marketplaces.find((x) => x.slug === slug);
  if (!m) notFound();

  const intro = (m.intro ?? []).filter((p) => p.trim());
  const sections = (m.sections ?? []).filter((s) => s.title?.trim());
  const faqs = (m.faqs ?? []).filter(
    (f) => f.question?.trim() && f.answer?.trim(),
  );
  // Page text written in one box (like an article); it sits between the overview and the sections.
  const body = bodyBlocks(m.body);
  const shift = body.length ? 1 : 0;
  const proof = proofFor(m);
  // Sections alternate background tone, starting after the (light) overview;
  // when the results band is shown it takes the first dark slot.
  const toneAt = (i: number) =>
    ((i + (proof ? 1 : 0)) % 2 === 0 ? "luster-strong" : "white") as
      | "luster-strong"
      | "white";
  const copy = serviceCopy(m);
  const area = categories.find((c) => c.key === categoryOf(m));

  return (
    <Sized heading={m.headingSize} text={m.textSize}>
      <PageHero
        eyebrow={area?.name ?? "Service"}
        title={copy.heroTitle}
        description={m.blurb}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: m.name },
        ]}
        image={m.heroImage || (IMAGES[m.slug] ?? AREA_IMAGES[categoryOf(m)])}
        video={m.heroVideo || (CLIPS[m.slug] ?? AREA_CLIPS[categoryOf(m)])}
        poster={
          m.heroPoster ||
          (m.heroVideo ? undefined : (POSTERS[m.slug] ??
              (CLIPS[m.slug] ? undefined : (AREA_POSTERS[categoryOf(m)] ?? AREA_IMAGES[categoryOf(m)]))))
        }
        mediaCaption={copy.mediaCaption}
      />

        {/* Overview */}
        <Section tone="white">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal direction="right">
              <span className="eyebrow">Overview</span>
              <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">
                {copy.overviewTitle}
              </h2>
              {(intro.length ? intro : [m.description]).map((p) => (
                <p
                  key={p}
                  className="mt-5 text-lg leading-relaxed text-muted-foreground"
                >
                  <RichInline text={p} />
                </p>
              ))}
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact">
                    {copy.ctaLabel}{" "}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal direction="left" delay={1}>
              {m.screenshot?.trim() ? (
                // A real screenshot, with the service's logo on a small card over its corner.
                <div className="relative pb-5">
                  <ScreenshotFrame src={m.screenshot} alt={m.screenshotAlt?.trim() || `${m.name} — screenshot`} />
                  <span className="absolute -bottom-0 left-6 inline-flex items-center rounded-xl border border-border bg-white px-4 py-2.5 shadow-card">
                    <Image
                      src={m.logo}
                      alt=""
                      width={160}
                      height={56}
                      className="h-8 w-auto max-w-[9rem] object-contain"
                    />
                  </span>
                </div>
              ) : m.features.length ? (
                // No screenshot yet: the service's headline capabilities on a petrol panel.
                <div className="card-navy rounded-3xl border border-border p-8 shadow-soft sm:p-9">
                  <span className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-card">
                    <Image
                      src={m.logo}
                      alt={`${m.name} logo`}
                      width={160}
                      height={56}
                      className="h-8 w-auto max-w-[9rem] object-contain"
                    />
                  </span>
                  <ul className="mt-7 space-y-4">
                    {m.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-habanero-50 text-habanero-600 ring-1 ring-habanero-100">
                          <Check className="size-3.5" strokeWidth={3} />
                        </span>
                        <span className="font-medium leading-snug text-navy">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-5 text-center">
                  <Image
                    src={m.logo}
                    alt={`${m.name} logo`}
                    width={240}
                    height={104}
                    className="h-16 w-auto max-w-[11rem] object-contain"
                  />
                  <GrowthChart className="w-44" />
                </div>
              )}
            </Reveal>
          </div>
        </Section>

        {/* One real case study with its measured results */}
        {proof ? <ServiceProof project={proof} tone="luster-strong" /> : null}

        {body.length ? (
          <Section tone={toneAt(0)} containerClassName="max-w-3xl">
            {/* The first block needs no gap above it: the section's own padding is the gap. */}
            <div className="[&>*:first-child]:mt-0">
              <ArticleBody blocks={body} />
            </div>
          </Section>
        ) : null}

        {/* Default feature grid: shown until page text or custom sections are added in the CMS */}
        {sections.length === 0 && !body.length ? (
          <Section tone={toneAt(0)}>
            <SectionHeading
              eyebrow="What we handle"
              title={copy.featuresTitle}
              description={copy.featuresDescription}
              className="mb-14"
            />
            <div className="grid gap-6 sm:grid-cols-2">
              {m.features.map((f, i) => (
                <Reveal key={f} direction="up" delay={i}>
                  <div className="flex h-full items-start gap-4 card-navy card-lift rounded-2xl border border-border bg-surface p-6 shadow-soft">
                    <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-aster-100 text-aster-700 ring-1 ring-aster-200">
                      <Check className="size-5" strokeWidth={3} />
                    </span>
                    <p className="font-semibold leading-snug text-navy">{f}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Section>
        ) : null}

        {sections.map((section, i) => (
          <ServiceContentSection
            key={section.title}
            section={section}
            tone={toneAt(i + shift)}
          />
        ))}

        {faqs.length ? (
          <ServiceFaq
            title={copy.faqTitle}
            faqs={faqs}
            tone={toneAt(Math.max(sections.length + shift, 1))}
          />
        ) : null}

      <CTA
        title={copy.ctaTitle}
        description={copy.ctaDescription}
      />
    </Sized>
  );
}
