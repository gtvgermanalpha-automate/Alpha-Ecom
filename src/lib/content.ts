/**
 * Single source of truth for site content.
 * Alpha Digital Solutions works in three service areas: digital marketing, website
 * design & development, and e-commerce (marketplace stores). Every service belongs to one.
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
import whyUsData from "@/content/why-us.json";
import processData from "@/content/process.json";
import awardsData from "@/content/awards.json";
import logoBarData from "@/content/logo-bar.json";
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
  /** Kept live and in search, but left out of the menus, the hub and the home page. */
  unlisted?: boolean;
  /** Photo on the service's card (menu and hub); empty falls back to the screenshot or a chosen photo. */
  cardImage?: string;
  /** Slug of the case study shown on the service page; empty picks one automatically. */
  proofProject?: string;
  /** A real screenshot shown in the service page overview (empty shows the logo and chart). */
  screenshot?: string;
  screenshotAlt?: string;
  /** Service page banner media (empty falls back to the built-in per-service defaults). */
  heroImage?: string;
  heroVideo?: string;
  heroPoster?: string;
  blurb: string; // short, for grids
  description: string; // longer, for detail
  features: string[];
  accent: string; // brand-ish accent for subtle theming (kept within neutral usage)
  /** Optional SEO overrides for the /services/[slug] page. */
  seoTitle?: string;
  seoDescription?: string;
  /* Optional long-form content for the /services/[slug] page (all editable in the CMS). */
  /** Service area: "E-Commerce", "Digital Marketing" or "Website Design & Development" (empty = Digital Marketing). */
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
  /** Optional page text written in one box, in the same blocks as an article body. */
  body?: string[];
  faqs?: { question: string; answer: string }[];
  ctaTitle?: string;
  ctaDescription?: string;
};

/** `href` makes the whole point a link, e.g. to a more specific service page. */
export type ServiceItem = { title: string; text?: string; icon?: string; href?: string };
export type ServiceSection = {
  /**
   * "Cards" = grid of cards, "List" = heading beside a list, "Steps" = numbered process,
   * "Table" = comparison table, "Text" = heading with plain paragraphs.
   */
  style?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  /** A real screenshot or photo shown in the section (path in /public or an upload). */
  image?: string;
  imageAlt?: string;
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

// The order the areas appear in everywhere (hero tabs, menus, Services page, footer order is set in footer.json).
const CATEGORY_KEYS: CategoryKey[] = ["marketing", "software", "ecommerce"];

/** The value saved on a service in the CMS, mapped to its service area. */
const CATEGORY_BY_LABEL: Record<string, CategoryKey> = {
  "E-Commerce": "ecommerce",
  "Digital Marketing": "marketing",
  "Website Design & Development": "software",
  // Older saved value for the same area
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
  /** The area's own hero headline on the home page; empty falls back to titleLead + name. */
  heroTitle: string;
  /** The line under the headline on the home page slide; empty falls back to the summary. */
  heroText: string;
  /** The slide's clip and its still frame; empty falls back to the built-in ones. */
  heroVideo: string;
  heroPoster: string;
  description: string;
  anchor: string;
  href: string;
  services: Marketplace[];
};

export const categories: Category[] = CATEGORY_KEYS.map((key) => ({
  key,
  name: sectionsData.categories[key].name,
  heroTitle: (sectionsData.categories[key] as { heroTitle?: string }).heroTitle ?? "",
  heroText: (sectionsData.categories[key] as { heroText?: string }).heroText ?? "",
  heroVideo: (sectionsData.categories[key] as { heroVideo?: string }).heroVideo ?? "",
  heroPoster: (sectionsData.categories[key] as { heroPoster?: string }).heroPoster ?? "",
  description: sectionsData.categories[key].description,
  anchor: CATEGORY_ANCHORS[key],
  href: `/services#${CATEGORY_ANCHORS[key]}`,
  services: marketplaces.filter((m) => !m.unlisted && categoryOf(m) === key),
}));

/**
 * The moving bar under the hero: the tools we work with. Each entry shows its
 * logo beside its name; one without a logo shows a stand-in icon.
 * Edited under "Moving bar" in the CMS; the order in the list is the order on the page.
 */
export type LogoBarItem = { slug?: string; name: string; icon?: IconKey; logo?: string };

export const logoBar = logoBarData as LogoBarItem[];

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
  /** Photo on the item's card. Without one the card shows the site gradient. */
  image?: string;
  /** Small label on a photo card (a case study's service, an article's topic). */
  tag?: string;
  /** Show the whole picture inside its frame instead of cropping it to fill the card (article covers). */
  fit?: boolean;
  /** Rendered as a plain link, so the page sees the "#…" part change. */
  native?: boolean;
};
export type NavColumn = { heading?: string; href?: string; description?: string; icon?: IconKey; items: NavChild[] };
/** Hover menu of a single-page item: an optional headline and button, then a photo card per link. */
export type NavMenu = {
  title?: string;
  description?: string;
  cta?: { label: string; href: string };
  items: NavChild[];
};
export type NavItem = { label: string; href: string; columns?: NavColumn[]; menu?: NavMenu };

/** Icon on each service area's card in the Services menu. */
const CATEGORY_ICONS: Record<CategoryKey, IconKey> = {
  ecommerce: "shopping-cart",
  marketing: "megaphone",
  software: "code-2",
};

/** Photo per capability, in the order the capabilities are listed in the CMS. */
export const CAPABILITY_IMAGES = [
  "/images/hero-marketing.jpg",
  "/images/service-ai-agents.jpg",
  "/images/insight-tiktok.jpg",
  "/images/service-web-development.jpg",
  "/images/service-automation-workflows.jpg",
  "/images/case-warehouse.jpg",
  "/images/insight-amazon.jpg",
];

const menuItem = (m: Marketplace): NavChild => ({
  label: m.name,
  href: `/services/${m.slug}`,
  description: m.blurb,
  logo: m.logo,
  // The card shows the site gradient unless a photo was chosen for it in the CMS.
  image: m.cardImage?.trim() || undefined,
});

/** Menu titles, edited under "Section headings" in the CMS. Page breadcrumbs use them too. */
export const navLabels = sectionsData.nav;

/* ------------------------------------------------------------------ */
/* Hero / generic copy                                                 */
/* ------------------------------------------------------------------ */

export const hero = {
  titleLead: homeData.titleLead,
  titleTail: homeData.titleTail,
  primaryCta: homeData.primaryCta,
  /** Text of the second button; it always opens the service area on show. */
  exploreLabel: homeData.exploreLabel,
};

/** Home page pieces edited under "Home page" in the CMS. */
export const homeContent = {
  /** The wide clip under the opening statement: what it shows (read by screen readers), the clip and its first frame. */
  showcaseLabel: homeData.showcaseLabel,
  showcaseVideo: homeData.showcaseVideo,
  showcasePoster: homeData.showcasePoster,
  /** The two buttons on the navy figures panel. */
  performanceCtas: homeData.performanceCtas,
  /** Button under the "How we work" steps. */
  processCta: homeData.processCta,
};

/* ------------------------------------------------------------------ */
/* Awards / certifications (carousel)                                  */
/* ------------------------------------------------------------------ */

export type Award = { slug?: string; title: string; subtitle: string; icon: IconKey; logo?: string };

export const awards = awardsData as Award[];

/* ------------------------------------------------------------------ */
/* Stats / counters                                                    */
/* ------------------------------------------------------------------ */

export type Stat = { value: number; suffix?: string; prefix?: string; label: string };

/** The figures on the navy panel of the home page, edited under "Home page" in the CMS. */
export const stats: Stat[] = homeData.stats;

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

export const portfolioCategories = ["All", "Website", "Google", "Amazon", "eBay", "Etsy", "Shopify", "TikTok Shop"] as const;
export type PortfolioCategory = (typeof portfolioCategories)[number];

/** The services a case study can show, in the order they appear everywhere: digital services first. */
export const portfolioServices = [
  "SEO",
  "AEO & GEO",
  "Social Media Marketing",
  "PPC & Paid Social",
  "Website Design & Development",
  "AI & Automation",
  "E-Commerce",
] as const;
export type PortfolioService = (typeof portfolioServices)[number];

export type Project = {
  slug: string;
  title: string;
  /** The service the project shows: the label on its card and its filter button. Empty counts as E-Commerce. */
  service?: string;
  /** The marketplace or platform the work was done on, shown beside its logo. Optional. */
  category?: Exclude<PortfolioCategory, "All"> | "";
  /** Optional: no logo is shown when empty. */
  marketplaceLogo?: string;
  tags: string[];
  excerpt: string;
  description: string;
  /** Optional picture on the project's card (and its menu card). Empty = the site gradient. */
  cardImage?: string;
  image: string;
  /** Optional description of the photo (alt text). Empty = built from the title and marketplace. */
  imageAlt?: string;
  results: { label: string; value: string }[];
  /** Optional full write-up, in the same blocks as an article body. Filled in, the project has its own page. */
  body?: string[];
  /** Optional SEO overrides for that page. */
  seoTitle?: string;
  seoDescription?: string;
};

/** A case study with a full write-up has a page of its own. */
export const hasCasePage = (p: Project) => (p.body ?? []).some((b) => typeof b === "string" && b.trim());

/** Where a case study opens: its own page, or the pop-up on the Case Studies page. */
export const projectHref = (p: Project) => (hasCasePage(p) ? `/portfolio/${p.slug}` : `/portfolio#${p.slug}`);

/** The service a case study is filed under. */
export const serviceOf = (p: Project): PortfolioService =>
  (portfolioServices as readonly string[]).includes(p.service ?? "") ? (p.service as PortfolioService) : "E-Commerce";

const serviceRank = (p: Project) => portfolioServices.indexOf(serviceOf(p));

/** Case studies in service order (digital services first); inside a service they keep the CMS order. */
export const projects = [...(caseStudiesData as Project[])].sort((a, b) => serviceRank(a) - serviceRank(b));

/** Filter buttons on the Case Studies page: only services that have a case study, in service order. */
export const portfolioFilters: ("All" | PortfolioService)[] = [
  "All",
  ...portfolioServices.filter((s) => projects.some((p) => serviceOf(p) === s)),
];

/** A short selection (home page, menu): one case study per service first, then the rest. */
export function projectSelection(limit: number): Project[] {
  const seen = new Set<string>();
  const first = projects.filter((p) => {
    const s = serviceOf(p);
    if (seen.has(s)) return false;
    seen.add(s);
    return true;
  });
  return [...first, ...projects.filter((p) => !first.includes(p))].slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  slug?: string;
  quote: string;
  /** Optional: the service the review is about. */
  service?: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  initials: string;
};

/** A review's place by its service: digital services first, then E-Commerce, then reviews with no service. */
const reviewRank = (t: Testimonial) => {
  const i = (portfolioServices as readonly string[]).indexOf(t.service ?? "");
  return i < 0 ? portfolioServices.length : i;
};

/** Client reviews, digital services first; inside a service they keep the CMS order. */
export const testimonials = [...(testimonialsData as Testimonial[])].sort((a, b) => reviewRank(a) - reviewRank(b));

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
  /** Optional description of the image (alt text). Empty = the article title. */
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

/* ------------------------------------------------------------------ */
/* Offices                                                             */
/* ------------------------------------------------------------------ */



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

/** Wording of the buttons and small labels used across the site, also under "Section headings". */
export const buttonLabels = sectionsData.buttons;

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

/* ------------------------------------------------------------------ */
/* Top navigation (last, because its menus draw on the content above)  */
/* ------------------------------------------------------------------ */

// No "Home" entry: the logo is the link back to the home page.
export const mainNav: NavItem[] = [
  {
    label: navLabels.services,
    href: "/services",
    // The areas are listed on the left; pointing at one shows its services as cards.
    // Each service picks its area in the CMS.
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
    label: navLabels.caseStudies,
    href: "/portfolio",
    menu: {
      title: sectionsData.caseStudies.title,
      description: sectionsData.caseStudies.description,
      cta: { label: sectionsData.buttons.viewAllCaseStudies, href: "/portfolio" },
      // Three case studies, one per service; each link opens that project on the Case Studies page.
      items: projectSelection(3).map((p) => ({
        label: p.title,
        href: projectHref(p),
        image: p.cardImage?.trim() || undefined,
        description: p.excerpt,
        // The label names the service only: no marketplace logo beside it.
        tag: serviceOf(p),
        // A pop-up link needs a plain anchor, so the open Case Studies page sees the #project change.
        native: !hasCasePage(p),
      })),
    },
  },
  {
    label: navLabels.blog,
    href: "/blog",
    menu: {
      title: sectionsData.insights.title,
      description: sectionsData.insights.description,
      cta: { label: sectionsData.buttons.viewAllArticles, href: "/blog" },
      // The first three articles in the CMS list.
      items: insights
        .filter((post) => post.slug)
        .slice(0, 3)
        .map((post) => ({
          label: post.title,
          href: `/blog/${post.slug}`,
          image: post.image,
          tag: post.category,
          fit: true,
        })),
    },
  },
  {
    label: navLabels.about,
    href: "/about",
    menu: {
      items: [
        // The cards of this menu keep their photos (the other menus show the site gradient).
        { label: navLabels.about, href: "/about", image: pagesData.about.image },
        { label: sectionsData.whyUs.eyebrow, href: "/about#why-us", image: "/images/hero-marketing.jpg" },
        { label: sectionsData.process.eyebrow, href: "/#process", image: "/images/hero-software.jpg" },
        // Contact has no place of its own in the bar; this card is its way in.
        { label: navLabels.contact, href: "/contact", image: "/images/contact-card.jpg" },
      ],
    },
  },
];
