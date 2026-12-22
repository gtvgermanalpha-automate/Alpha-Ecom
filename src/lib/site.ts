/** Central site configuration used across metadata, header, footer and structured data. */
import settings from "@/content/settings.json";

export const siteConfig = {
  ...settings,
  // In a real deployment set NEXT_PUBLIC_SITE_URL; falls back to the value in
  // settings.json for SEO/OG tags.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? settings.url,
} as const;

/** One-line head-office address for the footer, contact page and legal pages (empty if none is set). */
// Empty when no address is set in the dashboard; every place that shows it then skips it.
export const fullAddress = [settings.address.street, settings.address.city, settings.address.country]
  .map((part) => part.trim())
  .filter(Boolean)
  .join(", ");

export type SiteConfig = typeof siteConfig;

/** Social networks the dashboard offers, with the icon each one uses. */
export const SOCIAL_PLATFORMS = {
  Facebook: "facebook",
  LinkedIn: "linkedin",
  Instagram: "instagram",
  "X (Twitter)": "twitter",
  YouTube: "youtube",
} as const;
export type SocialPlatform = keyof typeof SOCIAL_PLATFORMS;

export type SocialLink = { platform: SocialPlatform; url: string; icon: string };

/**
 * Social links in the order set in the dashboard (Site settings > Social links).
 * Entries without an address or with an unknown network are left out. Content
 * saved before links became a list (one field per network) is still read.
 */
export const socialLinks: SocialLink[] = (() => {
  const raw = settings.social as unknown;
  const list: { platform?: unknown; url?: unknown }[] = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object"
      ? Object.entries(raw as Record<string, unknown>).map(([key, url]) => ({
          platform: (Object.keys(SOCIAL_PLATFORMS) as SocialPlatform[]).find((p) => SOCIAL_PLATFORMS[p] === key),
          url,
        }))
      : [];
  return list.flatMap((item) => {
    const platform = item.platform as SocialPlatform;
    const url = typeof item.url === "string" ? item.url.trim() : "";
    if (!url || !(platform in SOCIAL_PLATFORMS)) return [];
    return [{ platform, url, icon: SOCIAL_PLATFORMS[platform] }];
  });
})();
