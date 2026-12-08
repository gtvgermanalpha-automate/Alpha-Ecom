/**
 * Single source of truth for site content.
 * Alpha Digital Solutions works in three service areas: e-commerce (marketplace
 * stores), digital marketing and software development. Every service belongs to one.
 * Icons are string keys resolved through `@/lib/icons`.
 *
 * Data now lives in JSON files under `@/content` (a git-backed JSON CMS).
 * This module imports that JSON, casts it to the existing TypeScript types
 * and re-exports everything under the same names so consumers are unchanged.
 */

import marketplacesData from "@/content/marketplaces.json";
import capabilitiesData from "@/content/capabilities.json";
import caseStudiesData from "@/content/case-studies.json";
import testimonialsData from "@/content/testimonials.json";
import insightsData from "@/content/insights.json";
import faqsData from "@/content/faqs.json";
import officesData from "@/content/offices.json";
import whyUsData from "@/content/why-us.json";
import processData from "@/content/process.json";
import awardsData from "@/content/awards.json";
import homeData from "@/content/home.json";
import aboutData from "@/content/about.json";
import sectionsData from "@/content/sections.json";
import seoData from "@/content/seo.json";
import pagesData from "@/content/pages.json";
import footerData from "@/content/footer.json";
import sizesData from "@/content/sizes.json";
import legalData from "@/content/legal.json";

export type IconKey = string;

/* ------------------------------------------------------------------ */
/* Services (each one belongs to a service area)                       */
/* ------------------------------------------------------------------ */

export type Marketplace = {
  slug: string;
  name: string;
  logo: string; // path in /public
  blurb: string; // short, for grids
  description: string; // longer, for detail
  features: string[];
  accent: string; // brand-ish accent for subtle theming (kept within neutral usage)
  /** Optional SEO overrides for the /services/[slug] page. */
  seoTitle?: string;
  seoDescription?: string;
  /* Optional long-form content for the /services/[slug] page (all editable in the CMS). */
  /** Service area: "E-Commerce", "Digital Marketing" or "Software Development" (empty = Digital Marketing). */
  category?: string;
  /** Older entries stored a menu column instead of a service area ("Left" = a selling platform). */
  menuColumn?: string;
  heroTitle?: string;
  /** "Small" | "Medium" | "Large" — text sizes for the service page body (empty = Medium). */
  headingSize?: string;
  textSize?: string;
  overviewTitle?: string;
  intro?: string[];
  ctaLabel?: string;
  sections?: ServiceSection[];
  faqTitle?: string;
  faqs?: { question: string; answer: string }[];
  ctaTitle?: string;
  ctaDescription?: string;
};

export type ServiceItem = { title: string; text?: string; icon?: string };
export type ServiceSection = {
  /**
   * "Cards" = grid of cards, "List" = heading beside a list, "Steps" = numbered process,
   * "Table" = comparison table, "Text" = heading with plain paragraphs.
   */
  style?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  items?: ServiceItem[];
  /** Table layout: column headings (the first one sits above the row labels). */
  tableColumns?: string[];
  /** Table layout: one entry per row; `cells` line up with the columns after the first. */
  tableRows?: { label: string; cells?: string[] }[];
  outro?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export const marketplaces = marketplacesData as Marketplace[];

/* ------------------------------------------------------------------ */
/* Service areas                                                       */
/* ------------------------------------------------------------------ */

export type CategoryKey = "ecommerce" | "marketing" | "software";

const CATEGORY_KEYS: CategoryKey[] = ["ecommerce", "marketing", "software"];

/** The value saved on a service in the CMS, mapped to its service area. */
const CATEGORY_BY_LABEL: Record<string, CategoryKey> = {
  "E-Commerce": "ecommerce",
  "Digital Marketing": "marketing",
  "Software Development": "software",
};

/** Anchor of each area's group on the Services page. */
const CATEGORY_ANCHORS: Record<CategoryKey, string> = {
  ecommerce: "ecommerce",
  marketing: "digital-marketing",
  software: "software-development",
};

export function categoryOf(m: Marketplace): CategoryKey {
  const key = CATEGORY_BY_LABEL[m.category ?? ""];
  if (key) return key;
  // Saved before service areas existed: the old "Left" menu column held the selling platforms.
  return m.menuColumn === "Left" ? "ecommerce" : "marketing";
}

export type Category = {
  key: CategoryKey;
  /** Name and one-line summary, edited under "Section headings" in the CMS. */
  name: string;
  description: string;
  anchor: string;
  href: string;
  services: Marketplace[];
};

export const categories: Category[] = CATEGORY_KEYS.map((key) => ({
  key,
  name: sectionsData.categories[key].name,
  description: sectionsData.categories[key].description,
  anchor: CATEGORY_ANCHORS[key],
  href: `/services#${CATEGORY_ANCHORS[key]}`,
  services: marketplaces.filter((m) => categoryOf(m) === key),
}));

/** The selling platforms (the e-commerce area). The logo strip under the hero uses only these. */
export const platforms = categories[0].services;

/** Wording for a service page wherever its CMS field is left empty. */
export function serviceCopy(m: Marketplace) {
  const store = categoryOf(m) === "ecommerce";
  return {
    heroTitle: m.heroTitle?.trim() || (store ? `${m.name} Store Creation & Management` : m.name),
    overviewTitle:
      m.overviewTitle?.trim() || (store ? `Your ${m.name} channel, run end to end` : `${m.name}, handled end to end`),
    ctaLabel: m.ctaLabel?.trim() || (store ? `Get started on ${m.name}` : `Get started with ${m.name}`),
    mediaCaption: store ? `How we run ${m.name} for sellers` : `How we deliver ${m.name}`,
    featuresTitle: store ? `Everything your ${m.name} store needs` : `What our ${m.name} service covers`,
    featuresDescription: store
      ? `The full scope of what we manage for you on ${m.name}.`
      : "The full scope of what we handle for you.",
    faqTitle:
      m.faqTitle?.trim() ||
      (store ? `${m.name} store management: frequently asked questions` : `${m.name}: frequently asked questions`),
    ctaTitle: m.ctaTitle?.trim() || (store ? `Ready to grow on ${m.name}?` : `Ready to get started with ${m.name}?`),
    ctaDescription:
      m.ctaDescription?.trim() ||
      (store
        ? `Tell us about your products and we'll map the fastest path to profitable growth on ${m.name}.`
        : "Tell us about your goals and we'll come back with a clear plan."),
  };
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavChild = {
  label: string;
  href: string;
  description?: string;
  logo?: string;
  icon?: IconKey;
  /** Photo shown on the item's card in the "cards" menu. */
  image?: string;
};
export type NavColumn = { heading?: string; href?: string; description?: string; icon?: IconKey; items: NavChild[] };
export type NavItem = {
  label: string;
  href: string;
  columns?: NavColumn[];
  /** "areas": one card per column with its links inside. "cards": every link is its own photo card. */
  layout?: "areas" | "cards";
  /** Headline beside the cards in the "cards" menu. */
  intro?: { title: string; description?: string };
};

/** Icon on each service area's card in the Services menu. */
const CATEGORY_ICONS: Record<CategoryKey, IconKey> = {
  ecommerce: "shopping-cart",
  marketing: "megaphone",
  software: "code-2",
};

/** Photo per capability, in the order the capabilities are listed in the CMS. */
export const CAPABILITY_IMAGES = [
  "/images/case-warehouse.jpg",
  "/images/insight-amazon.jpg",
  "/images/hero-marketing.jpg",
  "/images/service-ai-agents.jpg",
  "/images/service-web-development.jpg",
  "/images/service-automation-workflows.jpg",
];

const menuItem = (m: Marketplace): NavChild => ({
  label: m.name,
  href: `/services/${m.slug}`,
  description: m.blurb,
  logo: m.logo,
});

/** Menu titles, edited under "Section headings" in the CMS. */
const navLabels = sectionsData.nav;

/** "What we do" menu: one photo card per capability from the CMS. */
const capabilityLinks: NavChild[] = (capabilitiesData as CapabilityTab[]).map((c, i) => ({
  label: c.label,
  href: `/what-we-do#${c.key}`,
  description: c.heading,
  icon: c.icon,
  image: CAPABILITY_IMAGES[i % CAPABILITY_IMAGES.length],
}));

// No "Home" entry: the logo is the link back to the home page.
export const mainNav: NavItem[] = [
  {
    label: navLabels.services,
    href: "/services",
    layout: "areas",
    // One card per service area; each service picks its area in the CMS.
    columns: categories
      .filter((c) => c.services.length > 0)
      .map((c) => ({
        heading: c.name,
        href: c.href,
        description: c.description,
        icon: CATEGORY_ICONS[c.key],
        items: c.services.map(menuItem),
      })),
  },
  {
    label: navLabels.whatWeDo,
    href: "/what-we-do",
    layout: "cards",
    intro: { title: sectionsData.capabilities.title, description: sectionsData.capabilities.description },
    columns: capabilityLinks.length > 0 ? [{ items: capabilityLinks }] : undefined,
  },
  { label: navLabels.caseStudies, href: "/portfolio" },
  { label: navLabels.blog, href: "/blog" },
  { label: navLabels.about, href: "/about" },
];

/* ------------------------------------------------------------------ */
/* Hero / generic copy                                                 */
/* ------------------------------------------------------------------ */

export const hero = {
  badge: homeData.badge,
  titleLead: homeData.titleLead,
  titleTail: homeData.titleTail,
  subtitle: homeData.subtitle,
  primaryCta: homeData.primaryCta,
  secondaryCta: homeData.secondaryCta,
};

/* ------------------------------------------------------------------ */
/* Awards / certifications (carousel)                                  */
/* ------------------------------------------------------------------ */

export type Award = { slug?: string; title: string; subtitle: string; icon: IconKey; logo?: string };

export const awards = awardsData as Award[];

/* ------------------------------------------------------------------ */
/* Stats / counters                                                    */
/* ------------------------------------------------------------------ */

export type Stat = { value: number; suffix?: string; prefix?: string; label: string; icon: IconKey };

export const stats: Stat[] = [
  { value: 1200, suffix: "+", label: "Stores launched", icon: "store" },
  { value: 9, prefix: "$", suffix: "M+", label: "Monthly sales managed", icon: "trending-up" },
  { value: 6, label: "Marketplaces mastered", icon: "globe" },
  { value: 98, suffix: "%", label: "Client retention", icon: "smile" },
];

/* ------------------------------------------------------------------ */
/* Why choose us (differentiators)                                     */
/* ------------------------------------------------------------------ */

export type Feature = { slug?: string; icon: IconKey; title: string; description: string };

export const whyUs = whyUsData as Feature[];

/* ------------------------------------------------------------------ */
/* What we handle (platform tabs)                                      */
/* ------------------------------------------------------------------ */

export type CapabilityTab = { slug?: string; key: string; label: string; icon: IconKey; heading: string; description: string; points: string[] };

export const capabilities = capabilitiesData as CapabilityTab[];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export type ProcessStep = { slug?: string; number: string; title: string; description: string; icon: IconKey };

export const processSteps = processData as ProcessStep[];

/* ------------------------------------------------------------------ */
/* Case studies / success stories (carousel)                          */
/* ------------------------------------------------------------------ */

export const portfolioCategories = ["All", "Amazon", "eBay", "Etsy", "Shopify", "TikTok Shop"] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  marketplaceLogo: string;
  tags: string[];
  excerpt: string;
  description: string;
  image: string;
  results: { label: string; value: string }[];
};

export const projects = caseStudiesData as Project[];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type Testimonial = { slug?: string; quote: string; name: string; role: string; company: string; rating: number; initials: string };

export const testimonials = testimonialsData as Testimonial[];

/* ------------------------------------------------------------------ */
/* Insights / blog                                                     */
/* ------------------------------------------------------------------ */

export type Insight = {
  slug?: string;
  title: string;
  category: string;
  readingTime: string;
  excerpt: string;
  image: string;
  date?: string;
  /** Article body as an ordered list of blocks: "## …" = heading, "- …" = bullet, else paragraph. */
  body?: string[];
  /** Optional SEO overrides for the article page. */
  seoTitle?: string;
  seoDescription?: string;
};

/** Article images must be site paths ("/uploads/x.jpg"); anything else would break the image component. */
const INSIGHT_IMAGE_FALLBACK = "/images/placeholder.svg";

export const insights = (insightsData as Insight[]).map((post) => ({
  ...post,
  image: post.image?.startsWith("/") ? post.image : INSIGHT_IMAGE_FALLBACK,
}));

/* ------------------------------------------------------------------ */
/* Offices                                                             */
/* ------------------------------------------------------------------ */

export type Office = { slug?: string; country: string; flag: string };

export const offices = officesData as Office[];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type Faq = { slug?: string; question: string; answer: string };

export const faqs = faqsData as Faq[];

/* ------------------------------------------------------------------ */
/* Contact form options                                                */
/* ------------------------------------------------------------------ */

export const interestOptions = homeData.interestOptions;

export const budgetOptions = homeData.budgetOptions;

export const sourceOptions = homeData.sourceOptions;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export type FooterColumn = { heading: string; links: { label: string; href: string }[] };

/** Footer copy + link columns, edited under "Footer" in the CMS. */
export const footerContent = footerData;

/** Heading / paragraph size per page ("Small" | "Medium" | "Large"), from the CMS. */
export const textSizes = sizesData;

export const footerColumns: FooterColumn[] = footerData.columns;

/* ------------------------------------------------------------------ */
/* About section + section headings (CMS-editable copy)                */
/* ------------------------------------------------------------------ */

export type SectionCopy = { eyebrow: string; title: string; description: string };

export const aboutContent = aboutData;

/** Eyebrow / title / intro line for each section, edited under "Section headings" in the CMS. */
export const sectionCopy = sectionsData;

/* ------------------------------------------------------------------ */
/* SEO titles + meta descriptions (CMS-editable)                       */
/* ------------------------------------------------------------------ */

/** Per-page SEO title + meta description, edited under "SEO" in the CMS. */
export const seo = seoData;

/* ------------------------------------------------------------------ */
/* Page banners + legal pages (CMS-editable)                           */
/* ------------------------------------------------------------------ */

/** Top banner (and bottom call-to-action) copy for each inner page. */
export const pageCopy = pagesData;

/** Privacy Policy + Terms & Conditions text. */
export const legal = legalData;
