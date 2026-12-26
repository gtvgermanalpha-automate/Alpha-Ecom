import {
  type FieldSpec,
  validateCollection,
  type ValidationResult,
} from "@/lib/cms/validate";
import { SERVICE_ICONS } from "@/lib/service-icons";
import { COLLECTION_GUIDES, SHARE_GUIDE } from "@/lib/cms/guides";

export type CollectionMode = "object" | "list";

export type Collection = {
  id: string; // URL-safe id used in API + edit routes
  label: string; // shown in the dashboard
  description: string;
  file: string; // repo-relative path
  mode: CollectionMode;
  idField?: string; // list entries are addressed by this field (default "slug")
  /** Where an entry's page lives: its address is this followed by the slug. */
  pagePath?: string;
  /** The page path is a real page, so a changed slug leaves a redirect from the old address. */
  pageRedirects?: boolean;
  /** How the order of this list shows on the site (the line under the list's title in the dashboard). */
  orderNote?: string;
  titleField?: string; // which field to show as an entry's title in lists
  fields: FieldSpec[];
  guide?: FieldSpec["guide"]; // picture + directions shown at the top of the section
  unused?: boolean; // kept for later, but no page shows it at present
  validate: (data: unknown) => ValidationResult;
};

const ctaFields: FieldSpec[] = [
  { key: "label", label: "Button text", type: "string", required: true, max: 40 },
  { key: "href", label: "Link (for example /contact)", type: "string", required: true },
];

const areaFields: FieldSpec[] = [
  { key: "name", label: "Name", type: "string", required: true, max: 40 },
  {
    key: "heroTitle",
    label:
      "Headline of this area's home page slide. One line per row; the last row shows in the accent colour. Empty: the shared opening line (under Home page) followed by the area's name",
    type: "text",
    plain: true,
    max: 90,
  },
  {
    key: "heroText",
    label: "Line under the headline on this area's home page slide. Empty: the summary below is used",
    type: "text",
    max: 220,
  },
  { key: "description", label: "Summary (Services page, and the home page slide when the line above is empty)", type: "text", required: true, max: 220 },
  { key: "heroVideo", label: "Clip behind this area's home page slide", type: "string" },
  { key: "heroPoster", label: "Slide clip's still frame (shown until the clip plays)", type: "string" },
];

const headingFields: FieldSpec[] = [
  {
    key: "eyebrow",
    label: "Small label",
    type: "string",
    required: true,
    max: 60,
  },
  { key: "title", type: "string", required: true },
  { key: "description", label: "Intro line", type: "text", max: 300 },
];

const seoFields: FieldSpec[] = [
  {
    key: "title",
    label: "SEO title (aim for 50-60 characters)",
    type: "string",
    required: true,
    max: 90,
  },
  {
    key: "description",
    label: "Meta description (aim for 140-160 characters)",
    type: "text",
    plain: true,
    required: true,
    max: 220,
  },
];

const seoOverrideFields: FieldSpec[] = [
  {
    key: "seoTitle",
    label: "SEO title (optional - leave empty to use the default)",
    type: "string",
    max: 90,
  },
  {
    key: "seoDescription",
    label: "Meta description (optional - leave empty to use the default)",
    type: "text",
    plain: true,
    max: 220,
  },
];

const bannerFields: FieldSpec[] = [
  {
    key: "eyebrow",
    label: "Small label",
    type: "string",
    required: true,
    max: 60,
  },
  { key: "title", label: "Banner title", type: "string", required: true },
  {
    key: "description",
    label: "Banner intro line",
    type: "text",
    required: true,
    max: 300,
  },
  { key: "image", label: "Background image", type: "string", required: true },
  {
    key: "video",
    label: "Background clip that plays over the image (optional - empty shows the image alone)",
    type: "string",
  },
  {
    key: "poster",
    label: "Clip's first frame, shown until it plays (optional - empty uses the background image)",
    type: "string",
  },
];

const bannerWithCtaFields: FieldSpec[] = [
  ...bannerFields,
  {
    key: "ctaTitle",
    label: "Bottom banner title (optional - empty uses the default)",
    type: "string",
  },
  {
    key: "ctaDescription",
    label: "Bottom banner text (optional - empty uses the default)",
    type: "text",
    max: 300,
  },
];

const linkFields: FieldSpec[] = [
  { key: "label", type: "string", required: true },
  { key: "href", label: "Link (e.g. /about)", type: "string", required: true },
];

const legalDocFields: FieldSpec[] = [
  {
    key: "updated",
    label: "Last updated date",
    type: "string",
    required: true,
    max: 40,
  },
  {
    key: "sections",
    label: "Sections",
    type: "object[]",
    required: true,
    fields: [
      { key: "title", label: "Section title", type: "string", required: true },
      {
        key: "body",
        label: 'Paragraphs (start a line with "- " for a bullet point)',
        type: "string[]",
        rich: true,
        required: true,
        max: 1500,
      },
    ],
  },
];

// Keep in step with SOCIAL_PLATFORMS in src/lib/site.ts (each needs an icon there).
const SOCIAL_PLATFORM_NAMES = ["Facebook", "LinkedIn", "Instagram", "X (Twitter)", "YouTube"] as const;

const TEXT_SIZES = ["Small", "Medium", "Large"] as const;
// "Right" first: it is what a newly created service starts with.
const SERVICE_AREAS = ["E-Commerce", "Digital Marketing", "Website Design & Development"] as const;
const SECTION_STYLES = ["Cards", "List", "Steps", "Table", "Text"] as const;
const sizeFields: FieldSpec[] = [
  {
    key: "headingSize",
    label: "Heading size",
    type: "string",
    enum: TEXT_SIZES,
  },
  {
    key: "textSize",
    label: "Paragraph size",
    type: "string",
    enum: TEXT_SIZES,
  },
];
// Keep in step with `portfolioServices` in lib/content.
const PORTFOLIO_SERVICES = [
  "SEO",
  "AEO & GEO",
  "Social Media Marketing",
  "PPC & Paid Social",
  "Website Design & Development",
  "AI & Automation",
  "E-Commerce",
] as const;
const PORTFOLIO_CATEGORIES = [
  "Website",
  "Google",
  "Amazon",
  "eBay",
  "Etsy",
  "Shopify",
  "TikTok Shop",
] as const;

/** Attach a guide panel to the first field of a shared field set. */
const withGuide = (
  fields: FieldSpec[],
  guide: FieldSpec["guide"],
): FieldSpec[] => fields.map((f, i) => (i === 0 ? { ...f, guide } : f));

const defs: Omit<Collection, "validate">[] = [
  {
    id: "settings",
    label: "Site settings",
    description: "Company name, contact details and social links.",
    file: "src/content/settings.json",
    mode: "object",
    fields: [
      { key: "name", type: "string", required: true },
      { key: "shortName", type: "string" },
      { key: "legalName", type: "string" },
      { key: "url", type: "string", format: "url" },
      { key: "tagline", type: "string" },
      { key: "description", type: "text", required: true },
      { key: "email", type: "string", format: "email", required: true },
      {
        key: "phone",
        label: "Phone number as shown (empty hides it from the footer, mobile menu, Contact and legal pages)",
        type: "string",
      },
      {
        key: "phoneHref",
        label: "Phone number for the tap-to-call link: digits only, with country code, for example +923001234567",
        type: "string",
      },
      {
        key: "whatsapp",
        label:
          "WhatsApp number for the floating chat button, with country code (for example +923001234567). Empty hides the button",
        type: "string",
        max: 20,
      },
      {
        key: "gaMeasurementId",
        label:
          "Google Analytics 4 measurement ID (looks like G-XXXXXXXXXX). Empty keeps analytics and the cookie bar off; with an ID set, analytics only runs for visitors who press Accept",
        type: "string",
        max: 20,
      },
      { key: "foundedYear", type: "number" },
      {
        key: "address",
        type: "object",
        fields: [
          { key: "street", label: "Street (leave the address empty to hide it everywhere)", type: "string" },
          { key: "city", type: "string" },
          { key: "country", type: "string" },
          { key: "countryCode", label: "Country code (two letters, for search engines)", type: "string" },
        ],
      },
      { key: "officeHours", type: "string" },
      { key: "timezone", type: "string" },
      {
        key: "topBar",
        label: "Announcement bar (the dark strip above the menu)",
        type: "object",
        fields: [
          { key: "text", label: "Text (leave empty to hide the bar)", type: "string", max: 110 },
          { key: "linkLabel", label: "Link text", type: "string", max: 40 },
          { key: "linkHref", label: "Link address, for example /contact", type: "string" },
        ],
      },
      { key: "ogImage", type: "string" },
      {
        key: "social",
        label: "Social links: the round icons in the footer, in this order. Add or remove as needed",
        type: "object[]",
        itemLabel: "Social link",
        fields: [
          { key: "platform", label: "Network", type: "string", required: true, enum: SOCIAL_PLATFORM_NAMES },
          {
            key: "url",
            label: "Page address (the full link, starting with https://)",
            type: "string",
            format: "url",
            required: true,
          },
        ],
      },
    ],
  },
  {
    id: "home",
    label: "Home page",
    description:
      "Hero headline and buttons, the four figures, the buttons inside the home page sections and the contact-form choices.",
    file: "src/content/home.json",
    mode: "object",
    fields: [
      {
        key: "titleLead",
        label: "Hero headline: first line (the name of the service area follows it)",
        type: "string",
        required: true,
      },
      {
        key: "titleTail",
        label: "Hero headline: words after the service area name (optional)",
        type: "string",
      },
      { key: "primaryCta", label: "Hero: first button (white)", type: "object", required: true, fields: ctaFields },
      {
        key: "exploreLabel",
        label: "Hero: second button text (it always opens the service area on show)",
        type: "string",
        required: true,
        max: 40,
      },
      {
        key: "showcaseLabel",
        label: "Wide video under the opening statement: what it shows (read aloud by screen readers)",
        type: "string",
        max: 160,
      },
      { key: "showcaseVideo", label: "Wide video under the opening statement: the clip", type: "string" },
      {
        key: "showcasePoster",
        label: "Wide video: its first frame, shown until it plays",
        type: "string",
      },
      {
        key: "stats",
        guide: {
          diagram: "stats",
          title: "Figures panel: the navy block under the dashboard picture",
          steps: [
            "Small label, title and intro line. These are edited under Section headings > Performance and expertise.",
            "The two buttons.",
            "The figures. Each has a number that counts up, optional characters before and after it, and a caption. Four fit the row.",
          ],
        },
        label: "Figures panel: the numbers (four fit the row)",
        type: "object[]",
        itemLabel: "Figure",
        required: true,
        fields: [
          { key: "prefix", label: "Before the number (for example $)", type: "string", max: 6 },
          { key: "value", label: "Number (digits only; it counts up on screen)", type: "number", required: true },
          { key: "suffix", label: "After the number (for example +, % or M+)", type: "string", max: 6 },
          { key: "label", label: "Caption", type: "string", required: true, max: 60 },
        ],
      },
      {
        key: "performanceCtas",
        label: "Figures panel: buttons",
        type: "object",
        required: true,
        fields: [
          { key: "primary", label: "White button", type: "object", required: true, fields: ctaFields },
          { key: "secondary", label: "Dark button", type: "object", required: true, fields: ctaFields },
        ],
      },
      {
        key: "processCta",
        label: "How we work: button under the steps",
        type: "object",
        required: true,
        fields: ctaFields,
      },
      {
        key: "interestOptions",
        label: 'Contact form: choices under "I\'m interested in"',
        type: "string[]",
        required: true,
      },
      { key: "budgetOptions", label: 'Contact form: choices under "Project budget"', type: "string[]", required: true },
      {
        key: "sourceOptions",
        label: 'Contact form: choices under "How did you hear about us"',
        type: "string[]",
        required: true,
      },
    ],
  },
  {
    id: "about",
    label: "About Alpha",
    description: "The About block on the Our Story page: image, title, paragraphs, ticked points and button.",
    file: "src/content/about.json",
    mode: "object",
    fields: [
      {
        key: "eyebrow",
        label: "Small label above the title",
        type: "string",
        required: true,
        max: 60,
      },
      { key: "title", type: "string", required: true },
      {
        key: "paragraphs",
        label: "Paragraphs",
        type: "string[]",
        rich: true,
        required: true,
        max: 800,
      },
      {
        key: "checklist",
        label: "Tick-list points",
        type: "string[]",
        required: true,
        max: 80,
      },
      {
        key: "cta",
        label: "Button",
        type: "object",
        required: true,
        fields: ctaFields,
      },
      { key: "image", type: "string", required: true },
      {
        key: "imageAlt",
        label: "Image description (alt text)",
        type: "string",
        required: true,
        max: 160,
      },
      {
        key: "statValue",
        label: "Badge on the image: number",
        type: "string",
        required: true,
        max: 24,
      },
      {
        key: "statLabel",
        label: "Badge on the image: caption",
        type: "string",
        required: true,
        max: 40,
      },
    ],
  },
  {
    id: "sections",
    label: "Section headings",
    description:
      "Menu titles, the three service areas, the heading above each section, and the wording of the buttons used across the site.",
    file: "src/content/sections.json",
    mode: "object",
    fields: [
      {
        key: "nav",
        label: "Top navigation: menu titles",
        type: "object",
        required: true,
        fields: [
          { key: "services", label: "Services menu (the dropdown)", type: "string", required: true, max: 30 },
          { key: "caseStudies", label: "Case studies page", type: "string", required: true, max: 30 },
          { key: "blog", label: "Knowledge page (Blog)", type: "string", required: true, max: 30 },
          { key: "about", label: "Our Story page (About)", type: "string", required: true, max: 30 },
          { key: "contact", label: "Contact page (card in the Our Story menu)", type: "string", required: true, max: 30 },
        ],
      },
      {
        key: "categories",
        label:
          "Service areas: name and summary. Used for the home page hero slides and area cards, the Services menu columns and the Services page groups",
        type: "object",
        required: true,
        fields: [
          { key: "ecommerce", label: "Area 1: e-commerce (marketplaces)", type: "object", required: true, fields: areaFields },
          { key: "marketing", label: "Area 2: digital marketing", type: "object", required: true, fields: areaFields },
          { key: "software", label: "Area 3: website design & development", type: "object", required: true, fields: areaFields },
        ],
      },
      {
        key: "services",
        label:
          "Services. Title: the large opening statement on the home page. Intro line: the sentence above the three area cards. All three: the heading of the list on the Services page",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "marqueeLine",
        label: "Home: heading above the three service area cards",
        type: "string",
        required: true,
        max: 120,
      },
      {
        key: "performance",
        label: "Home: figures panel (the navy block under the dashboard picture). The numbers are under Home page",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "process",
        label: "Home: How we work. The small label is also a card in the Our Story menu",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "testimonials",
        label: "Testimonials (home, Our Story and Case Studies pages)",
        type: "object",
        required: true,
        fields: [
          ...headingFields,
          {
            key: "ratingLine",
            label: "Line beside the Google stars (empty hides it)",
            type: "string",
            max: 60,
          },
        ],
      },
      {
        key: "insights",
        label: "Articles: heading above the moving row on the home page, and inside the Knowledge menu",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "faq",
        label: "FAQ (home, Services and Contact pages)",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "cta",
        label: "Closing banner near the end of each page. A page can set its own title and text under Page banners",
        type: "object",
        required: true,
        fields: [
          { key: "title", type: "string", required: true },
          { key: "description", label: "Text", type: "text", required: true, max: 300 },
          { key: "buttonLabel", label: "White button text (opens the Contact page)", type: "string", required: true, max: 40 },
          { key: "emailLabel", label: "Email button text", type: "string", required: true, max: 40 },
        ],
      },
      {
        key: "caseStudies",
        label: "Case studies: heading on the Case Studies page and inside the Case Studies menu",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "whyUs",
        label: "Why Alpha (Our Story page). The small label is also a card in the Our Story menu",
        type: "object",
        required: true,
        fields: headingFields,
      },
      {
        key: "buttons",
        label: "Buttons and small labels used across the site",
        type: "object",
        required: true,
        fields: [
          { key: "allServices", label: "Home: button beside the service areas heading", type: "string", required: true, max: 40 },
          {
            key: "exploreArea",
            label: "Home: button on each area card (the area name is added after it)",
            type: "string",
            required: true,
            max: 24,
          },
          { key: "learnMore", label: "Services page: button on each service card", type: "string", required: true, max: 40 },
          { key: "viewAllServices", label: "Services menu: link under the list", type: "string", required: true, max: 40 },
          { key: "viewAllCaseStudies", label: "Case Studies menu: button", type: "string", required: true, max: 40 },
          {
            key: "viewAllArticles",
            label: "Home articles row and Knowledge menu: button",
            type: "string",
            required: true,
            max: 40,
          },
          { key: "readMore", label: "Article cards: link text", type: "string", required: true, max: 30 },
          {
            key: "featured",
            label: "Knowledge page: tag on the large first article",
            type: "string",
            required: true,
            max: 24,
          },
          { key: "talkToUs", label: "Our Story page: button in the Why Alpha block", type: "string", required: true, max: 40 },
        ],
      },
      {
        key: "platformTabs",
        label: 'Not shown on the site at present: heading of the "What we handle" cards',
        type: "object",
        required: true,
        fields: headingFields,
      },
    ],
  },
  {
    id: "seo",
    label: "SEO titles & descriptions",
    description:
      'Search-engine title and meta description for each page. " | Alpha Digital Solutions" is added after every title automatically, except the home page. Service pages and blog articles have their own SEO fields inside each Marketplaces / Insights entry.',
    file: "src/content/seo.json",
    mode: "object",
    fields: [
      {
        key: "home",
        label: "Home page (full title, no suffix added)",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "services",
        label: "Services page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "caseStudies",
        label: "Case Studies page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "about",
        label: "Our Story page (About)",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "contact",
        label: "Contact page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "blog",
        label: "Knowledge page (Blog index)",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "privacy",
        label: "Privacy Policy page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "terms",
        label: "Terms & Conditions page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "social",
        guide: SHARE_GUIDE,
        label:
          "Social sharing preview for the home page (WhatsApp, Facebook, LinkedIn, X). Other pages show their own SEO title and description; the image is used on every page",
        type: "object",
        required: true,
        fields: [
          {
            key: "title",
            label: "Preview title",
            type: "string",
            required: true,
            max: 90,
          },
          {
            key: "description",
            label: "Preview description",
            type: "text",
            plain: true,
            required: true,
            max: 220,
          },
          {
            key: "image",
            label:
              "Preview image (1200 x 630 px - empty uses the default card)",
            type: "string",
          },
        ],
      },
      { key: "keywords", label: "Site keywords", type: "string[]", max: 60 },
    ],
  },
  {
    id: "pages",
    label: "Page banners",
    description:
      "The banner at the top of each inner page (label, title, intro line, background image), the closing banner at the bottom, and the Contact page's own text.",
    file: "src/content/pages.json",
    mode: "object",
    fields: [
      {
        key: "services",
        label: "Services page",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "caseStudies",
        label: "Case Studies page",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "about",
        label: "Our Story page (About)",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "blog",
        label: "Knowledge page (Blog)",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "contact",
        label: "Contact page",
        type: "object",
        required: true,
        fields: bannerFields,
      },
      {
        key: "contactContent",
        label: "Contact page: consultation card and contact cards (beside the form)",
        type: "object",
        required: true,
        fields: [
          { key: "eyebrow", label: "Consultation card: small label", type: "string", required: true, max: 60 },
          { key: "title", label: "Consultation card: title", type: "string", required: true },
          { key: "text", label: "Consultation card: text", type: "text", required: true, max: 300 },
          { key: "points", label: "Consultation card: ticked points", type: "string[]", required: true, max: 140 },
          { key: "emailLabel", label: "Email card: label", type: "string", required: true, max: 30 },
          { key: "emailHint", label: "Email card: small line under the address", type: "string", max: 80 },
          { key: "phoneLabel", label: "Phone card: label", type: "string", required: true, max: 30 },
          { key: "phoneHint", label: "Phone card: small line under the number", type: "string", max: 80 },
          {
            key: "hoursLabel",
            label: "Office hours card: label (the hours and time zone are under Site settings)",
            type: "string",
            required: true,
            max: 30,
          },
          { key: "officeLabel", label: "Address card: label", type: "string", required: true, max: 30 },
          { key: "officeHint", label: "Address card: small line under the address", type: "string", max: 80 },
        ],
      },
      {
        key: "privacy",
        label: "Privacy Policy page",
        type: "object",
        required: true,
        fields: bannerFields,
      },
      {
        key: "terms",
        label: "Terms & Conditions page",
        type: "object",
        required: true,
        fields: bannerFields,
      },
    ],
  },
  {
    id: "footer",
    label: "Footer",
    description:
      "The consultation strip, newsletter heading and link columns in the footer. Contact details and social links live in Site settings.",
    file: "src/content/footer.json",
    mode: "object",
    fields: [
      {
        key: "stripTitle",
        label: "Consultation strip - title",
        type: "string",
        required: true,
      },
      {
        key: "stripText",
        label: "Consultation strip - text (optional)",
        type: "string",
        max: 200,
      },
      {
        key: "stripButton",
        label: "Consultation strip - button",
        type: "object",
        required: true,
        fields: linkFields,
      },
      {
        key: "newsletterHeading",
        label: "Newsletter heading",
        type: "string",
        required: true,
        max: 80,
      },
      {
        key: "columns",
        label: "Link columns",
        type: "object[]",
        required: true,
        fields: [
          {
            key: "heading",
            label: "Column heading",
            type: "string",
            required: true,
            max: 40,
          },
          {
            key: "links",
            label: "Links",
            type: "object[]",
            required: true,
            fields: linkFields,
          },
        ],
      },
    ],
  },
  {
    id: "legal",
    label: "Legal pages",
    description:
      "The full text of the Privacy Policy and Terms & Conditions pages.",
    file: "src/content/legal.json",
    mode: "object",
    fields: [
      {
        key: "privacy",
        label: "Privacy Policy",
        type: "object",
        required: true,
        fields: legalDocFields,
      },
      {
        key: "terms",
        label: "Terms & Conditions",
        type: "object",
        required: true,
        fields: legalDocFields,
      },
    ],
  },
  {
    id: "sizes",
    label: "Text sizes",
    description:
      "Heading and paragraph size for each page: Small, Medium (the normal size) or Large. The six service pages have their own size options inside each Marketplaces entry.",
    file: "src/content/sizes.json",
    mode: "object",
    fields: [
      {
        key: "home",
        label: "Home page",
        type: "object",
        required: true,
        fields: sizeFields,
        guide: {
          diagram: "sizes",
          title: "Text sizes",
          steps: [
            "Heading size changes every heading on that page, including the top banner.",
            "Paragraph size changes the body text. Small labels and buttons stay the same.",
          ],
        },
      },
      {
        key: "services",
        label: "Services page",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "caseStudies",
        label: "Case Studies page",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "about",
        label: "Our Story page (About)",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "contact",
        label: "Contact page",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "blog",
        label: "Knowledge page and all articles",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "legal",
        label: "Privacy Policy and Terms pages",
        type: "object",
        required: true,
        fields: sizeFields,
      },
    ],
  },
  {
    id: "marketplaces",
    label: "Services",
    description:
      "Every service shown across the site, in three areas: e-commerce, digital marketing and website design & development. Each entry also holds the content of its own service page: sections, FAQs and buttons.",
    file: "src/content/marketplaces.json",
    mode: "list",
    pagePath: "/services/",
    pageRedirects: true,
    orderNote:
      "Cards are grouped by service area. Inside an area the site shows them in this order; set a card's position with the number box or the arrows.",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      {
        key: "name",
        type: "string",
        required: true,
        guide: {
          diagram: "tile",
          title: "Service card (home page, Services page and menus)",
          steps: [
            "Logo.",
            "Name.",
            "Blurb: the short text on the card. It is also the line under the heading on the service page banner.",
            "Features: the short points on the card.",
          ],
        },
      },
      { key: "logo", type: "string", required: true },
      {
        key: "unlisted",
        label:
          "Hide from the menus, the Services page and the home page. The page itself stays live, in search and in the sitemap",
        type: "boolean",
      },
      {
        key: "screenshot",
        label:
          "Service page: real screenshot shown beside the overview (the marketplace, or work of ours). Empty shows the logo and chart instead",
        type: "string",
      },
      {
        key: "screenshotAlt",
        label: "Screenshot: one-line description for screen readers and search engines",
        type: "string",
        max: 200,
      },
      {
        key: "heroImage",
        label: "Service page: banner photo (also the still frame behind the banner clip)",
        type: "string",
      },
      { key: "heroVideo", label: "Service page: looping clip behind the banner", type: "string" },
      {
        key: "heroPoster",
        label: "Service page: the clip's first frame, shown until it plays (optional - empty uses the banner photo)",
        type: "string",
      },
      {
        key: "cardImage",
        label: "Photo on this service's card in the menu and on the Services page (optional: empty shows the site gradient, like the other cards)",
        type: "string",
      },
      {
        key: "proofProject",
        label:
          "Case study shown on this service page: type its address name from the Case studies list, for example vintage-loft (empty picks the matching one automatically, or none)",
        type: "string",
        max: 80,
      },
      { key: "blurb", type: "text", required: true },
      { key: "description", type: "text", required: true },
      { key: "features", type: "string[]", required: true },
      { key: "accent", type: "string", format: "hex", required: true },
      {
        key: "category",
        label:
          "Service area: decides the Services menu column, the group on the Services page and the home page slide. Default = Digital Marketing. The area names are edited under Section headings",
        type: "string",
        enum: SERVICE_AREAS,
      },
      ...withGuide(seoOverrideFields, {
        diagram: "seo",
        title: "Google search result for this service page",
        steps: [
          'SEO title: the blue link. " | Alpha Digital Solutions" is added automatically.',
          "Meta description: the grey text under it.",
        ],
      }),
      {
        key: "heroTitle",
        guide: {
          diagram: "hero",
          title: "Service page: top banner",
          steps: [
            "Main heading of the page.",
            "The line under it comes from the Blurb field above.",
          ],
        },
        label:
          'Service page: main heading (empty = "<Name> Store Creation & Management")',
        type: "string",
        max: 120,
      },
      {
        key: "headingSize",
        guide: {
          diagram: "sizes",
          title: "Service page: text sizes",
          steps: [
            "Heading size changes every heading on this service page.",
            "Paragraph size changes the body text. Small labels and buttons stay the same.",
          ],
        },
        label: "Service page: heading size (Default = Medium)",
        type: "string",
        enum: TEXT_SIZES,
      },
      {
        key: "textSize",
        label: "Service page: paragraph size (Default = Medium)",
        type: "string",
        enum: TEXT_SIZES,
      },
      {
        key: "overviewTitle",
        guide: {
          diagram: "overview",
          title: "Service page: overview (first block under the banner)",
          steps: [
            "Overview heading.",
            "Opening paragraphs. Add one item per paragraph.",
            "Button text. The button opens the Contact page.",
          ],
        },
        label: "Service page: overview heading (empty uses the default)",
        type: "string",
        max: 140,
      },
      {
        key: "intro",
        label:
          "Service page: opening paragraphs (empty uses the description above)",
        type: "string[]",
        rich: true,
        max: 800,
      },
      {
        key: "ctaLabel",
        label: "Service page: button text under the opening paragraphs",
        type: "string",
        max: 60,
      },
      {
        key: "body",
        label:
          "Service page: page text in one box (optional). Shown under the overview, above the content sections. Use it in place of the sections below, or together with them",
        type: "string[]",
        longText: true,
        longTextNoun: "page text",
      },
      {
        key: "sections",
        guide: {
          diagram: "layouts",
          title: "Service page: content sections",
          steps: [
            "Add one entry per section. They appear on the page in the same order.",
            "Pick a layout for each: Cards (grid), List (heading on the left, points on the right), Steps (numbered), Table (comparison table) or Text (paragraphs only).",
            "Each point gets an icon. Leave it on Default to pick one from the point title, or choose one.",
            "Fill in Button text to show a cyan button in that section.",
            "Add an image to a section and it appears in a browser-style frame: beside the text in the List layout, above the points elsewhere.",
          ],
        },
        label: "Service page: content sections (shown in this order)",
        type: "object[]",
        itemLabel: "Section",
        fields: [
          {
            key: "style",
            label:
              "Layout: Cards (grid), List (heading beside a list), Steps (numbered), Table (comparison table) or Text (paragraphs only)",
            type: "string",
            enum: SECTION_STYLES,
          },
          {
            key: "eyebrow",
            label: "Small label above the heading (optional)",
            type: "string",
            max: 60,
          },
          {
            key: "title",
            label: "Section heading",
            type: "string",
            required: true,
            max: 140,
          },
          {
            key: "intro",
            label: "Intro text (optional). In the Table and Text layouts, each new line is a paragraph",
            type: "text",
            max: 2000,
          },
          {
            key: "image",
            label: "Real screenshot or photo shown in this section (optional)",
            type: "string",
          },
          {
            key: "imageAlt",
            label: "Image: one-line description for screen readers (fill in when an image is set)",
            type: "string",
            max: 200,
          },
          {
            key: "items",
            label: "Points",
            type: "object[]",
            itemLabel: "Point",
            fields: [
              {
                key: "title",
                label: "Point title",
                type: "string",
                required: true,
                max: 120,
              },
              { key: "text", label: "Point text", type: "text", max: 600 },
              {
                key: "href",
                label: "Link (optional): makes the whole point open this page, for example /services/seo-services-for-shopify",
                type: "string",
                max: 200,
              },
              {
                key: "icon",
                label: "Icon (Default picks one from the point title)",
                type: "string",
                enum: SERVICE_ICONS,
              },
            ],
          },
          {
            key: "tableColumns",
            label: "Table layout only: column headings (the first is above the row names)",
            type: "string[]",
            max: 80,
          },
          {
            key: "tableRows",
            label: "Table layout only: rows",
            type: "object[]",
            itemLabel: "Row",
            fields: [
              { key: "label", label: "Row name (first column)", type: "string", required: true, max: 80 },
              { key: "cells", label: "Values, one per remaining column, in order", type: "string[]", rich: true, max: 300 },
            ],
          },
          {
            key: "outro",
            label: "Closing line (optional)",
            type: "text",
            max: 600,
          },
          {
            key: "ctaLabel",
            label: "Button text (empty = no button)",
            type: "string",
            max: 60,
          },
          {
            key: "ctaHref",
            label: "Button link (empty = /contact)",
            type: "string",
            max: 200,
          },
        ],
      },
      {
        key: "faqTitle",
        guide: {
          diagram: "faq",
          title: "Service page: FAQ",
          steps: [
            "FAQ heading.",
            "Questions and answers. The FAQ block only shows when at least one question is added.",
          ],
        },
        label: "Service page: FAQ heading (empty uses the default)",
        type: "string",
        max: 140,
      },
      {
        key: "faqs",
        label: "Service page: FAQs",
        type: "object[]",
        itemLabel: "Question",
        fields: [
          { key: "question", type: "string", required: true },
          { key: "answer", type: "text", required: true },
        ],
      },
      {
        key: "ctaTitle",
        guide: {
          diagram: "banner",
          title: "Service page: closing banner",
          steps: [
            "Banner heading.",
            "Banner text. The buttons are the same on every page.",
          ],
        },
        label: "Service page: closing banner heading (empty uses the default)",
        type: "string",
        max: 120,
      },
      {
        key: "ctaDescription",
        label: "Service page: closing banner text (empty uses the default)",
        type: "text",
        max: 300,
      },
    ],
  },
  {
    id: "capabilities",
    label: "Capabilities",
    description: 'Not shown on the site at present. The "What we handle" cards, kept in case that section returns.',
    unused: true,
    file: "src/content/capabilities.json",
    mode: "list",
    titleField: "label",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "key", type: "string", required: true },
      { key: "label", type: "string", required: true },
      { key: "icon", type: "string", required: true },
      { key: "heading", type: "string", required: true },
      { key: "description", type: "text", required: true },
      { key: "points", type: "string[]", required: true },
    ],
  },
  {
    id: "case-studies",
    label: "Case studies",
    description:
      "The project cards on the Case Studies page, in the order of this list. The first three also show in the Case Studies menu and the first four on the home page. Every card opens the project's own page.",
    file: "src/content/case-studies.json",
    mode: "list",
    pagePath: "/portfolio/",
    pageRedirects: true,
    orderNote:
      "The site shows the cards in exactly this order: number 1 comes first. The first three also show in the Case Studies menu and the first four on the home page. Set a card's position with the number box or the arrows.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", type: "string", required: true },
      {
        key: "service",
        label:
          "Service the project shows (the dark label on the card and the filter button on the Case Studies page)",
        type: "string",
        required: true,
        enum: PORTFOLIO_SERVICES,
      },
      {
        key: "category",
        label:
          "Marketplace or platform the work was done on (optional: shown on the project's page; None leaves it out)",
        type: "string",
        enum: PORTFOLIO_CATEGORIES,
        emptyLabel: "None",
      },
      {
        key: "marketplaceLogo",
        label: "Marketplace or platform logo (optional: shown on the project's page; empty shows no logo)",
        type: "string",
      },
      { key: "tags", label: "Tags (the card shows the first three)", type: "string[]", required: true },
      { key: "excerpt", label: "Short text on the card and in the menu", type: "text", required: true },
      { key: "description", label: "Longer text: the opening paragraph of the project's page", type: "text", required: true },
      {
        key: "body",
        label:
          "Full case study (optional): the write-up on the project's page, under the results and the opening paragraph. Empty, the page shows those alone",
        type: "string[]",
        longText: true,
        longTextNoun: "case study",
      },
      {
        key: "cardImage",
        label:
          "Card picture (optional): shown on the project's card and its menu card. Best shape: 2:1, for example 1200 x 600 px; it always fills the card. Empty shows the site gradient",
        type: "string",
      },
      {
        key: "image",
        label: "Photo (the banner of the project's page)",
        type: "string",
        required: true,
      },
      {
        key: "imageAlt",
        label: "Photo description (alt text). Empty uses the title and marketplace",
        type: "string",
        max: 160,
      },
      {
        key: "results",
        label: "Results. The first one is the badge on the card; all show on the project's page",
        type: "object[]",
        itemLabel: "Result",
        fields: [
          { key: "value", label: "Figure (for example +212%)", type: "string", required: true },
          { key: "label", label: "What it measures (for example Revenue)", type: "string", required: true },
        ],
      },
      {
        key: "seoTitle",
        label: "SEO title of the case study's own page (optional - empty uses the title)",
        type: "string",
        max: 90,
      },
      {
        key: "seoDescription",
        label: "Meta description of the case study's own page (optional - empty uses the short text)",
        type: "text",
        plain: true,
        max: 220,
      },
    ],
  },
  {
    id: "testimonials",
    label: "Testimonials",
    description:
      "Client reviews in the slider on the home, Our Story and Case Studies pages. Only add reviews real clients gave. Reviews for digital services show first. With no reviews in the list, the section is hidden.",
    file: "src/content/testimonials.json",
    mode: "list",
    orderNote:
      "Reviews for digital services show first, then E-Commerce, then reviews with no service. Inside each group the site shows them in this order.",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "quote", label: "Review (the client's own words)", type: "text", required: true },
      {
        key: "service",
        label:
          "Service the review is about (optional): shown as a small label on the review. Digital services show before E-Commerce and before reviews with None",
        type: "string",
        enum: PORTFOLIO_SERVICES,
        emptyLabel: "None",
      },
      { key: "name", type: "string", required: true },
      { key: "role", type: "string", required: true },
      { key: "company", type: "string", required: true },
      { key: "rating", type: "number", required: true },
      { key: "initials", type: "string", required: true },
    ],
  },
  {
    id: "insights",
    label: "Articles (Knowledge)",
    description:
      "Blog articles. They show in list order: the moving row on the home page, the Knowledge page (the first is the large featured card) and the Knowledge menu (the first three).",
    file: "src/content/insights.json",
    mode: "list",
    pagePath: "/blog/",
    pageRedirects: true,
    orderNote:
      "The site shows the articles in exactly this order: number 1 is the large featured card, and the first three show in the Knowledge menu. Set an article's position with the number box or the arrows.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", label: "Title (the card heading and the main heading of the article)", type: "string", required: true },
      {
        key: "category",
        label: "Topic (the small label above the article title and on its card in the Knowledge menu)",
        type: "string",
        required: true,
      },
      { key: "readingTime", label: "Reading time (for example 6 min read)", type: "string", required: true },
      { key: "date", label: "Date (shown on the article page)", type: "string" },
      {
        key: "excerpt",
        label: "Summary: the text on the card and under the article title. Home page cards show its first two lines",
        type: "text",
        required: true,
      },
      {
        key: "image",
        label:
          "Image (the card picture and the article banner). Best shape: 16:9, for example 1600 x 900 px. The picture always fills its frame, so other shapes are trimmed at the edges",
        type: "string",
        required: true,
      },
      {
        key: "imageAlt",
        label: "Image description (alt text). Empty uses the title",
        type: "string",
        max: 160,
      },
      { key: "body", label: "Article body", type: "string[]", longText: true },
      ...seoOverrideFields,
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    description: "The question list on the home, Services and Contact pages.",
    file: "src/content/faqs.json",
    mode: "list",
    titleField: "question",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "question", type: "string", required: true },
      { key: "answer", type: "text", required: true },
    ],
  },
  {
    id: "why-us",
    label: "Why-us points",
    description: 'The reasons listed in the "Why Alpha" block on the Our Story page.',
    file: "src/content/why-us.json",
    mode: "list",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "icon", type: "string", required: true },
      { key: "title", type: "string", required: true },
      { key: "description", type: "text", required: true },
    ],
  },
  {
    id: "process",
    label: "Process steps",
    description: "The numbered How we work steps on the home page.",
    file: "src/content/process.json",
    mode: "list",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "number", label: "Number (kept for ordering notes; not shown on the site)", type: "string" },
      { key: "title", type: "string", required: true },
      { key: "description", type: "text", required: true },
      { key: "icon", label: "Icon (kept, but not shown at present)", type: "string", required: true },
    ],
  },
  {
    id: "logo-bar",
    label: "Moving bar",
    description:
      "The moving bar under the home page banner: the tools you work with. The order here is the order on the page.",
    file: "src/content/logo-bar.json",
    mode: "list",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "name", label: "Name shown beside the logo", type: "string", required: true, max: 40 },
      {
        key: "icon",
        label: "Stand-in icon (used only when there is no logo)",
        type: "string",
        enum: [
          "search",
          "sparkles",
          "share-2",
          "mouse-pointer-click",
          "megaphone",
          "target",
          "globe",
          "map-pin",
          "line-chart",
          "bar-chart",
          "trending-up",
          "bot",
          "message-square-quote",
          "eye",
          "instagram",
          "facebook",
          "linkedin",
          "youtube",
          "play-circle",
          "mail",
          "code-2",
          "layout-dashboard",
          "smartphone",
          "workflow",
          "zap",
          "repeat",
          "cpu",
          "cloud",
          "shopping-cart",
          "store",
          "star",
        ],
      },
      { key: "logo", label: "Logo: the tool's own mark, square if possible (SVG, or PNG at least 512 pixels wide, so it stays sharp)", type: "string" },
    ],
  },
  {
    id: "awards",
    label: "Awards & badges",
    description: "The moving Recognition strip of badges on the Our Story and Contact pages, in this order.",
    file: "src/content/awards.json",
    mode: "list",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", type: "string", required: true },
      { key: "subtitle", type: "string", required: true },
      { key: "icon", type: "string", required: true },
      { key: "logo", type: "string" },
    ],
  },
  {
    id: "redirects",
    label: "Redirects",
    description:
      "Old page addresses that forward to new ones. One is added for you when you change the slug of a service or an article; remove one only if the old address should stop working.",
    file: "src/content/redirects.json",
    mode: "list",
    idField: "from",
    titleField: "from",
    fields: [
      { key: "from", label: "Old address (for example /services/old-name)", type: "string", format: "path", required: true, max: 200 },
      { key: "to", label: "New address (for example /services/new-name)", type: "string", format: "path", required: true, max: 200 },
    ],
  },
];

export const collections: Collection[] = defs.map((d) => ({
  ...d,
  guide: COLLECTION_GUIDES[d.id],
  idField: d.mode === "list" ? (d.idField ?? "slug") : undefined,
  validate: (data: unknown) =>
    validateCollection(
      { mode: d.mode, idField: d.idField ?? "slug", fields: d.fields },
      data,
    ),
}));

const byId = Object.fromEntries(collections.map((c) => [c.id, c]));
export const getCollection = (id: string): Collection | undefined => byId[id];

/** Map a repo file path back to its collection (for labelling diffs). */
export const collectionByFile = (file: string) =>
  collections.find((c) => c.file === file || file.endsWith(c.file));
