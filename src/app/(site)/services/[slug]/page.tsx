import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { marketplaces, services } from "@/lib/content";
import { shareMeta } from "@/lib/og";
import { PlatformPage } from "@/components/sections/platform-page";
import { ServicePage } from "@/components/sections/service-page";
import { Sized } from "@/components/shared/sized";
import { plainInline } from "@/lib/inline-text";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [...services, ...marketplaces].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const page = marketplaces.find((m) => m.slug === slug);
  if (!service && !page) return {};
  const title = service
    ? service.seoTitle?.trim() || service.name
    : page!.seoTitle?.trim() || page!.heroTitle?.trim() || `${page!.name} Store Creation & Management`;
  const description = service ? service.seoDescription?.trim() || plainInline(service.summary) : page!.seoDescription?.trim() || plainInline(page!.description);
  return { title, description, alternates: { canonical: `/services/${slug}` }, ...shareMeta(`/services/${slug}`, title, description) };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (service) return <Sized page="services"><ServicePage service={service} /></Sized>;
  const page = marketplaces.find((m) => m.slug === slug);
  if (!page) notFound();
  return <Sized heading={page.headingSize} text={page.textSize}><PlatformPage page={page} /></Sized>;
}
