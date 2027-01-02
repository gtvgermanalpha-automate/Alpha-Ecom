/**
 * Single source of truth for site content.
 *
 * The data lives in JSON files under `@/content` (a git-backed CMS, edited at /admin).
 * This module types that JSON for the pages.
 *
 * Import it from server components only: pulling it into a "use client" file would send
 * every article and service page to the browser. Client components take what they need as props.
 */

import { anchor } from "@/lib/utils";
import marketplacesData from "@/content/marketplaces.json";
import servicesData from "@/content/services.json";
import solutionsData from "@/content/solutions.json";
import caseStudiesData from "@/content/case-studies.json";
import testimonialsData from "@/content/testimonials.json";
import insightsData from "@/content/insights.json";
import faqsData from "@/content/faqs.json";
import officesData from "@/content/offices.json";
import whyUsData from "@/content/why-us.json";
import processData from "@/content/process.json";
import homeData from "@/content/home.json";
import aboutData from "@/content/about.json";
import sectionsData from "@/content/sections.json";
import seoData from "@/content/seo.json";
import pagesData from "@/content/pages.json";
import footerData from "@/content/footer.json";
import sizesData from "@/content/sizes.json";
import legalData from "@/content/legal.json";

/* ─── Services: the five kinds of work ─── */

export const VISUALS = ["Storefront", "Listings", "Mapping", "Campaigns", "Dispatch"] as const;
export type Visual = (typeof VISUALS)[number];

export type Service = {
  slug: string;
  name: string;
  /** One line for menus and lists. */
  line: string;
  title: string;
  summary: string;
  visual: Visual;
  items: { title: string; text: string }[];
  deliverables: string[];
  /** Slugs of related platform or service pages. */
  platforms: string[];
  faqs: { question: string; answer: string }[];
  seoTitle?: string;
  seoDescription?: string;
};

export const services = servicesData as Service[];

/* ─── Solutions: the same work, found by problem ─── */

export type Solution = {
  slug: string;
  name: string;
  situation: string;
  summary: string;
  steps: string[];
  /** Slugs of the services involved. */
  services: string[];
};

export const solutions = solutionsData as Solution[];

/* ─── Platform pages (Shopify, eBay, OnBuy...) and the SEO service pages ─── */

export type Marketplace = {
  slug: string;
  name: string;
  logo: string; // path in /public
  blurb: string; // short, for grids
  description: string; // longer, for detail
  features: string[];
  /** More text after the sections, one block per line (see ArticleBody). */
  body?: string[];
  accent: string; // brand-ish accent for subtle theming (kept within neutral usage)
  /** Optional SEO overrides for the /services/[slug] page. */
  seoTitle?: string;
  seoDescription?: string;
  /* Optional long-form content for the /services/[slug] page (all editable in the CMS). */
  /** Services menu column: "Left", "Right" or "Hidden". Empty = Right. Left = a selling platform. */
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

/** Selling platforms ("Left" in the dashboard). */
export const platforms = marketplaces.filter((m) => m.menuColumn === "Left");

/** Search and AI visibility pages ("Right" in the dashboard). */
export const searchServices = marketplaces.filter((m) => m.menuColumn !== "Left" && m.menuColumn !== "Hidden");

/* ─── Work ─── */

export type Project = {
  slug: string;
  title: string;
  /** Anything that is not a real client project is labeled as a demonstration on the page. */
  kind: "Concept demonstration" | "Client project";
  client?: string;
  area: string;
  /** The full write-up, one block per line (see ArticleBody). */
  body?: string[];
  visual: Visual | "Picture";
  image?: string;
  excerpt: string;
  objective: string;
  challenge: string;
  solution: { title: string; text: string }[];
  stack: string[];
  measures: string[];
  /** Shown for client projects only. */
  results: { label: string; value: string }[];
};

export const projects = caseStudiesData as Project[];

/* ─── Reviews: empty until real ones are added in the dashboard ─── */

export type Testimonial = { slug: string; quote: string; name: string; role: string; company: string };

export const testimonials = testimonialsData as Testimonial[];

/* ─── Guides (blog) ─── */

export type Insight = {
  slug?: string;
  title: string;
  category: string;
  readingTime: string;
  excerpt: string;
  image: string;
  /** What the picture shows. */
  imageAlt?: string;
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

/* ─── Everything else ─── */

export type Office = { slug?: string; country: string; flag: string };
export const offices = officesData as Office[];

export type Faq = { slug?: string; question: string; answer: string };
export const faqs = faqsData as Faq[];

export type Reason = { slug: string; title: string; description: string };
export const whyUs = whyUsData as Reason[];

export type ProcessStep = { slug: string; number: string; title: string; description: string; deliverable: string };
export const processSteps = processData as ProcessStep[];

export const home = homeData;
export const about = aboutData;
export const sectionCopy = sectionsData;
export const seo = seoData;
export const pageCopy = pagesData;
export const footerContent = footerData;
export const legal = legalData;

/** Heading / paragraph size per page ("Small" | "Medium" | "Large"), from the dashboard. */
export const textSizes = sizesData;

/* ─── Navigation ─── */

export type NavData = {
  /** The services in the menu. Marketplace Management lists the platforms, each with its own page; the others their first three kinds of work. */
  services: { label: string; href: string; items: { label: string; href: string }[] }[];
  solutions: { label: string; href: string; line: string }[];
};

/** Where a kind of work leads: "eBay management" to the eBay page, anything else to its place on the service page. */
export function itemHref(s: Service, title: string): string {
  const platform = s.visual === "Listings" ? platforms.find((p) => title.startsWith(`${p.name} `)) : undefined;
  return platform ? `/services/${platform.slug}` : `/services/${s.slug}#${anchor(title)}`;
}

export const navData: NavData = {
  // Operations stays out of the menu; the home page, the Services page and the footer lead to it.
  services: services.filter((s) => s.visual !== "Dispatch").map((s) => ({
    label: s.name,
    href: `/services/${s.slug}`,
    items: s.visual === "Listings" ? platforms.map((p) => ({ label: p.name, href: `/services/${p.slug}` })) : s.items.slice(0, 3).map((i) => ({ label: i.title, href: itemHref(s, i.title) })),
  })),
  solutions: solutions.map((s) => ({ label: s.name, href: `/solutions#${s.slug}`, line: s.situation })),
};

/** Name + address of any page under /services, whichever list it comes from. */
export function serviceLink(slug: string): { label: string; href: string; logo?: string } | null {
  const service = services.find((s) => s.slug === slug);
  if (service) return { label: service.name, href: `/services/${slug}` };
  const platform = marketplaces.find((m) => m.slug === slug);
  return platform ? { label: platform.name, href: `/services/${slug}`, logo: platform.logo } : null;
}
