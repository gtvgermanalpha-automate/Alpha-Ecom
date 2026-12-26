import type { Metadata } from "next";

import { seo } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/** Social-share preview: a custom image from the CMS, or the generated default card. */
export const socialImage = {
  url: seo.social.image || "/og-default",
  width: 1200,
  height: 630,
  alt: seo.social.title,
};

/**
 * Social-share tags (Open Graph + X/Twitter) for a page. Next.js replaces
 * (does not merge) a parent's `openGraph` / `twitter`, so every page calls this
 * with its own path, title and description. The home page omits the last two
 * and gets the "Social sharing preview" text from the CMS.
 */
export function shareMeta(
  path: string,
  title: string = seo.social.title,
  description: string = seo.social.description,
  /** Page-specific preview image (e.g. an article's cover); falls back to the brand card. */
  image?: string,
  /** Articles and case studies: shared as an article, with its date when it has one. */
  article?: { publishedTime?: string }
): Pick<Metadata, "openGraph" | "twitter"> {
  const img = image?.trim()
    ? { url: image, width: 1200, height: 630, alt: title }
    : socialImage;
  return {
    openGraph: {
      ...(article ? { type: "article" as const, ...article } : { type: "website" as const }),
      locale: "en_US",
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [img.url],
    },
  };
}

/** Search results cut titles at about 60 characters, so a long one goes without the company name. */
export const pageTitle = (title: string): Metadata["title"] =>
  `${title} | ${siteConfig.name}`.length > 60 ? { absolute: title } : title;
