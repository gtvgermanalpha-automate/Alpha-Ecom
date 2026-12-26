import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  buttonLabels,
  categories,
  categoryOf,
  contactHref,
  marketplaces,
  serviceCopy,
  type ServiceSection,
} from "@/lib/content";
import { pageTitle, shareMeta } from "@/lib/og";
import { plainInline } from "@/lib/inline-text";
import { serviceData } from "@/lib/structured-data";
import { Sized } from "@/components/shared/sized";
import { ArticleBody, bodyBlocks } from "@/components/shared/article-body";
import { PageHero } from "@/components/sections/page-hero";
import { CTA } from "@/components/sections/cta";
import { FAQ } from "@/components/sections/faq";
import { proofFor, ServiceProof } from "@/components/sections/service-proof";
import { planSections, ServiceContentSection } from "@/components/sections/service-sections";
import { serviceMedia } from "@/components/services/media";
import { ServiceOverview } from "@/components/services/overview";
import { Band, type Tone } from "@/components/services/parts";
import { NicheSeoPages, nicheSeoPages, parentOf, RelatedServices } from "@/components/services/related";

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
    title: pageTitle(title),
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

  const areaKey = categoryOf(m);
  const area = categories.find((c) => c.key === areaKey);
  const copy = serviceCopy(m);
  const media = serviceMedia(m);
  const parent = parentOf(m);
  const proof = proofFor(m);
  const faqs = (m.faqs ?? []).filter((f) => f.question?.trim() && f.answer?.trim());
  // Page text written in one box (like an article); it sits between the overview and the sections.
  const body = bodyBlocks(m.body);
  const written = (m.sections ?? []).filter((s) => s.title?.trim());
  // Until page text or sections are added in the CMS, the headline features stand in for them.
  const features: ServiceSection[] =
    !written.length && !body.length && m.features?.length
      ? [
          {
            style: "Cards",
            title: copy.featuresTitle,
            intro: copy.featuresDescription,
            items: m.features.map((title) => ({ title })),
          },
        ]
      : [];
  const sections = written.length ? written : features;

  // Grounds alternate down the page; two light neighbours on the same one share a single gap.
  const before: Tone = proof && !body.length ? "navy" : "white";
  const plan = planSections(sections, areaKey, before);
  const lastTone = plan.at(-1)?.tone ?? before;
  const faqTone = lastTone === "white" ? "mist" : "white";
  const afterFaq: Tone = faqs.length ? faqTone : lastTone;
  const nicheTone: Tone | null =
    nicheSeoPages.length && m.slug === "seo-services" ? (afterFaq === "mist" ? "white" : "mist") : null;
  const beforeRelated = nicheTone ?? afterFaq;
  const relatedTone: Tone = beforeRelated === "mist" ? "white" : "mist";

  return (
    <Sized heading={m.headingSize} text={m.textSize}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData(m, media.image)).replace(/</g, "\\u003c") }}
      />
      <PageHero
        layout={areaKey === "ecommerce" || m.unlisted ? "split" : "backdrop"}
        eyebrow={area?.name}
        title={copy.heroTitle}
        description={m.blurb}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          ...(parent ? [{ label: parent.name, href: `/services/${parent.slug}` }] : []),
          { label: m.name },
        ]}
        image={media.image}
        video={media.video}
        poster={media.poster}
        mediaCaption={copy.mediaCaption}
        cta={{ label: buttonLabels.consultation, href: contactHref(m.slug) }}
      />

      <ServiceOverview m={m} area={areaKey} media={media} showFeatures={!features.length} />

      {proof ? <ServiceProof project={proof} /> : null}

      {body.length ? (
        <Band flush={!proof}>
          {/* The first block needs no gap above it: the section above already leaves one. */}
          <div className="max-w-[46rem] lg:ml-[25%] [&>*:first-child]:mt-0">
            <ArticleBody blocks={body} />
          </div>
        </Band>
      ) : null}

      {plan.map((section, i) => (
        <ServiceContentSection key={i} area={areaKey} plan={section} slug={m.slug} accent={m.accent} media={media} />
      ))}

      {/* An empty description keeps the site's general FAQ line off the service's own questions. */}
      <FAQ title={copy.faqTitle} description="" items={faqs} tone={faqTone} structuredData />

      {nicheTone ? <NicheSeoPages tone={nicheTone} /> : null}
      <RelatedServices m={m} tone={relatedTone} />

      <CTA title={copy.ctaTitle} description={copy.ctaDescription} service={m.slug} />
    </Sized>
  );
}
