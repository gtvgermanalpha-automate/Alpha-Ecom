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
  validate: (data: unknown) => ValidationResult;
};

const headingFields: FieldSpec[] = [
  { key: "title", type: "string", required: true, max: 260 },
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
  { key: "title", label: "Page heading", type: "string", required: true },
  { key: "description", label: "Intro line", type: "text", max: 300 },
];

const faqFields: FieldSpec[] = [
  { key: "question", type: "string", required: true },
  { key: "answer", type: "text", required: true },
];

const pointFields: FieldSpec[] = [
  { key: "title", type: "string", required: true },
  { key: "text", type: "text", required: true, max: 400 },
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

const socialFields: FieldSpec[] = [
  { key: "facebook", type: "string", format: "url" },
  { key: "linkedin", type: "string", format: "url" },
  { key: "instagram", type: "string", format: "url" },
  { key: "twitter", type: "string", format: "url" },
  { key: "youtube", type: "string", format: "url" },
];

const TEXT_SIZES = ["Small", "Medium", "Large"] as const;
// "Right" first: it is what a newly created service starts with.
const MENU_COLUMNS = ["Right", "Left", "Hidden"] as const;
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
const PROJECT_KINDS = ["Concept demonstration", "Client project"] as const;
const VISUAL_CHOICES = ["Storefront", "Listings", "Mapping", "Campaigns", "Dispatch"] as const;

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
      { key: "description", type: "text", plain: true, required: true },
      { key: "email", type: "string", format: "email", required: true },
      { key: "phone", label: "Phone (empty: not shown)", type: "string" },
      { key: "phoneHref", label: "Phone for the call link, digits only", type: "string" },
      { key: "foundedYear", type: "number" },
      {
        key: "address",
        type: "object",
        fields: [
          { key: "street", label: "Street (leave the address empty to hide it)", type: "string" },
          { key: "city", type: "string" },
          { key: "country", type: "string" },
          { key: "countryCode", type: "string" },
        ],
      },
      { key: "officeHours", type: "string" },
      { key: "timezone", type: "string" },
      { key: "ogImage", type: "string" },
      { key: "social", type: "object", fields: socialFields },
    ],
  },
  {
    id: "home",
    label: "Home & form options",
    description: "The first screen of the home page, and the choices in the contact form.",
    file: "src/content/home.json",
    mode: "object",
    fields: [
      { key: "title", label: "First slide: headline", type: "string", required: true, max: 70 },
      { key: "subtitle", label: "First slide: text under the headline", type: "text", plain: true, required: true, max: 300 },
      {
        key: "slides",
        label: "More slides, in order (four or fewer works best)",
        type: "object[]",
        itemLabel: "Slide",
        fields: [
          { key: "title", label: "Headline", type: "string", required: true, max: 50 },
          { key: "text", label: "Text under the headline", type: "text", plain: true, required: true, max: 160 },
          { key: "href", label: "Page the headline opens (e.g. /services/shopify)", type: "string", required: true },
          { key: "picture", label: "Studio picture", type: "string", required: true, enum: ["Logo gate", "Storefront", "Market stalls", "Delivery van", "Rising steps"] },
          { key: "image", label: "Or your own picture (at least 1920 px wide, calm in the upper middle, where the words sit)", type: "string" },
        ],
      },
      { key: "interestOptions", label: "Contact form: what do you need help with", type: "string[]", required: true },
      { key: "budgetOptions", label: "Contact form: budget", type: "string[]", required: true },
      { key: "sourceOptions", label: "Contact form: how did you find us", type: "string[]", required: true },
    ],
  },
  {
    id: "about",
    label: "About Alpha Digital Solutions",
    description: "The story, figures and principles on the About page. The figures also show on the home page.",
    file: "src/content/about.json",
    mode: "object",
    fields: [
      { key: "title", type: "string", required: true },
      { key: "paragraphs", label: "Story, one item per paragraph", type: "string[]", rich: true, required: true, max: 900 },
      {
        key: "figures",
        label: "Figures (only numbers you can prove; remove an entry to hide it)",
        type: "object[]",
        itemLabel: "Figure",
        fields: [
          { key: "value", type: "string", required: true },
          { key: "label", label: "Caption", type: "string", required: true },
        ],
      },
      { key: "principles", label: "How we work with you", type: "object[]", itemLabel: "Principle", fields: pointFields },
    ],
  },
  {
    id: "sections",
    label: "Section headings",
    description: "The heading and intro line of each section.",
    file: "src/content/sections.json",
    mode: "object",
    fields: [
      { key: "day", label: "Home: the daylight screen that opens as you scroll", type: "object", fields: headingFields },
      { key: "positioning", label: "Home: the large statement", type: "object", fields: headingFields },
      { key: "ecosystem", label: "Marketplace Management page: the Buy one demonstration", type: "object", fields: headingFields },
      { key: "services", label: "Home: the five services", type: "object", fields: headingFields },
      { key: "pipeline", label: "E-commerce Automation page: the demonstration", type: "object", fields: headingFields },
      { key: "platforms", label: "Home: the row of platforms", type: "object", fields: headingFields },
      { key: "whyUs", label: "Why Alpha Digital Solutions", type: "object", fields: headingFields },
      { key: "caseStudies", label: "Home: work", type: "object", fields: headingFields },
      { key: "approach", label: "Our approach", type: "object", fields: headingFields },
      { key: "testimonials", label: "Client reviews (hidden while there are none)", type: "object", fields: headingFields },
      { key: "insights", label: "Guides (not shown on the site at the moment)", type: "object", fields: headingFields },
      { key: "faq", label: "Questions", type: "object", fields: headingFields },
      { key: "locations", label: "Regions (Contact page)", type: "object", fields: headingFields },
      { key: "cta", label: "Closing call to action", type: "object", fields: headingFields },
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
        key: "solutions",
        label: "Solutions page",
        type: "object",
        required: true,
        fields: seoFields,
      },
      {
        key: "platforms",
        label: "Platforms page",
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
        label: "About page",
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
        label: "Blog index page",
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
    label: "Page headings",
    description:
      "The heading and intro line at the top of each inner page, and the call to action at the bottom.",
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
        key: "solutions",
        label: "Solutions page",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "platforms",
        label: "Platforms page",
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
        label: "About page",
        type: "object",
        required: true,
        fields: bannerWithCtaFields,
      },
      {
        key: "blog",
        label: "Blog page",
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
      "The newsletter heading and link columns in the footer. Contact details and social links live in Site settings.",
    file: "src/content/footer.json",
    mode: "object",
    fields: [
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
        key: "solutions",
        label: "Solutions page",
        type: "object",
        required: true,
        fields: sizeFields,
      },
      {
        key: "platforms",
        label: "Platforms page",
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
        label: "About page",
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
        label: "Blog page and all articles",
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
    label: "Platform & SEO pages",
    description:
      "One page per platform (Shopify, eBay, OnBuy...) and per SEO service: sections, FAQs and buttons.",
    file: "src/content/marketplaces.json",
    mode: "list",
    pagePath: "/services/",
    pageRedirects: true,
    orderNote: "Menus and lists show the pages in this order, platforms and search services separately. Set a card's position with the number box or the arrows.",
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
      { key: "blurb", type: "text", plain: true, required: true },
      { key: "description", type: "text", required: true },
      { key: "features", type: "string[]", required: true },
      { key: "accent", type: "string", format: "hex", required: true },
      {
        key: "menuColumn",
        label:
          "Menu: Left (selling platforms, in the menu under Marketplace Management), Right (SEO services, on the Services page) or Hidden (on neither). Default = Right. The column headings are edited under Section headings",
        type: "string",
        enum: MENU_COLUMNS,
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
        key: "sections",
        guide: {
          diagram: "layouts",
          title: "Service page: content sections",
          steps: [
            "Add one entry per section. They appear on the page in the same order.",
            "Pick a layout for each: Cards (grid), List (heading on the left, points on the right), Steps (numbered), Table (comparison table) or Text (paragraphs only).",
            "Each point gets an icon. Leave it on Default to pick one from the point title, or choose one.",
            "Fill in Button text to show a button in that section.",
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
        key: "body",
        label: "Service page: more text (optional): type it or paste it from Google Docs. It shows after the sections above",
        type: "string[]",
        longText: true,
        longTextNoun: "page text",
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
    id: "services",
    label: "Services",
    description: "The four services. Each entry is a page; all but E-commerce Operations also show on the home page and in the menu.",
    file: "src/content/services.json",
    mode: "list",
    pagePath: "/services/",
    pageRedirects: true,
    orderNote: "The home page, the Services page and the menu show the services in this order. Set a card's position with the number box or the arrows.",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "name", type: "string", required: true },
      { key: "line", label: "One line (menus and lists)", type: "string", required: true, max: 120 },
      { key: "title", label: "Page heading", type: "string", required: true },
      { key: "summary", label: "Page intro", type: "text", required: true, max: 400 },
      { key: "visual", label: "Demonstration shown beside it", type: "string", required: true, enum: VISUAL_CHOICES },
      { key: "items", label: "What is included", type: "object[]", itemLabel: "Item", fields: pointFields },
      { key: "deliverables", label: "What the client gets", type: "string[]", max: 120 },
      { key: "platforms", label: "Related pages (the last part of the address, e.g. ebay)", type: "string[]", max: 60 },
      { key: "faqs", label: "Questions", type: "object[]", itemLabel: "Question", fields: faqFields },
      ...seoOverrideFields,
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    description: "The situations on the Solutions page.",
    file: "src/content/solutions.json",
    mode: "list",
    orderNote: "The Solutions page and menu show them in this order. Set a card's position with the number box or the arrows.",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "name", label: "Name (menu)", type: "string", required: true },
      { key: "situation", label: "The problem, in the client's words", type: "string", required: true, max: 120 },
      { key: "summary", type: "text", required: true, max: 400 },
      { key: "steps", label: "What we do, in order", type: "string[]", required: true, max: 160 },
      { key: "services", label: "Services involved (last part of the address, e.g. automation-engineering)", type: "string[]", max: 60 },
    ],
  },
  {
    id: "case-studies",
    label: "Work",
    description:
      "Projects on the Work page. Choose Client project only for real, approved work: results are shown for those only. Anything else is labeled as a concept demonstration.",
    file: "src/content/case-studies.json",
    mode: "list",
    pagePath: "/portfolio/",
    pageRedirects: true,
    orderNote: "The Work page and the home page show the projects in this order: number 1 comes first. Set a card's position with the number box or the arrows.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", type: "string", required: true },
      { key: "kind", label: "Kind", type: "string", required: true, enum: PROJECT_KINDS },
      { key: "client", label: "Client name (client projects only)", type: "string" },
      { key: "area", label: "Type of work", type: "string", required: true, max: 60 },
      { key: "visual", label: "Demonstration to show, or Picture to use the image below", type: "string", required: true, enum: [...VISUAL_CHOICES, "Picture"] },
      { key: "image", label: "Picture (at least 1600 px wide)", type: "string" },
      { key: "excerpt", label: "Short text", type: "text", required: true },
      { key: "objective", type: "text", required: true, max: 400 },
      { key: "challenge", type: "text", required: true },
      { key: "solution", type: "object[]", itemLabel: "Part", fields: pointFields },
      { key: "body", label: "Full write-up (optional): type it or paste it from Google Docs. It shows above the results", type: "string[]", longText: true, longTextNoun: "project write-up" },
      { key: "stack", label: "Technology used", type: "string[]", max: 60 },
      { key: "measures", label: "What gets measured", type: "string[]", max: 120 },
      {
        key: "results",
        label: "Results (client projects only, and only figures you can prove)",
        type: "object[]",
        itemLabel: "Result",
        fields: [
          { key: "label", type: "string", required: true },
          { key: "value", type: "string", required: true },
        ],
      },
    ],
  },
  {
    id: "testimonials",
    label: "Client reviews",
    description: "Real client quotes, used with permission. The section stays hidden until there is at least one.",
    file: "src/content/testimonials.json",
    mode: "list",
    orderNote: "Reviews show on the site in this order.",
    titleField: "name",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "quote", type: "text", required: true },
      { key: "name", type: "string", required: true },
      { key: "role", type: "string", required: true },
      { key: "company", type: "string", required: true },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    description: "Blog/guide cards.",
    file: "src/content/insights.json",
    mode: "list",
    pagePath: "/blog/",
    pageRedirects: true,
    orderNote: "The Guides page shows the articles in this order: number 1 is the large one. Set a card's position with the number box or the arrows.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", type: "string", required: true },
      { key: "category", type: "string", required: true },
      { key: "readingTime", type: "string", required: true },
      { key: "date", type: "string" },
      { key: "excerpt", type: "text", required: true },
      { key: "image", type: "string", required: true },
      { key: "imageAlt", label: "What the picture shows (for search engines and screen readers)", type: "string", max: 160 },
      { key: "body", label: "Article body", type: "string[]", longText: true },
      ...seoOverrideFields,
    ],
  },
  {
    id: "faqs",
    label: "FAQs",
    description: "Questions and answers.",
    file: "src/content/faqs.json",
    mode: "list",
    orderNote: "Questions show on the site in this order.",
    titleField: "question",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "question", type: "string", required: true },
      { key: "answer", type: "text", required: true },
    ],
  },
  {
    id: "offices",
    label: "Offices",
    description:
      "Countries we operate in (flag + name) shown in the footer and contact page.",
    file: "src/content/offices.json",
    mode: "list",
    titleField: "country",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "country", type: "string" },
      { key: "flag", type: "string", required: true },
    ],
  },
  {
    id: "why-us",
    label: "Why Alpha Digital Solutions points",
    description: "The points in the Why Alpha Digital Solutions section.",
    file: "src/content/why-us.json",
    mode: "list",
    orderNote: "Points show on the site in this order.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "title", type: "string", required: true },
      { key: "description", type: "text", required: true, max: 240 },
    ],
  },
  {
    id: "process",
    label: "Our approach",
    description: "The numbered steps on the home and About pages.",
    file: "src/content/process.json",
    mode: "list",
    orderNote: "Steps show on the site in this order.",
    titleField: "title",
    fields: [
      { key: "slug", type: "string", format: "slug", required: true },
      { key: "number", type: "string", required: true },
      { key: "title", type: "string", required: true },
      { key: "description", type: "text", required: true, max: 240 },
      { key: "deliverable", label: "What the client has at the end of the step", type: "string", required: true, max: 60 },
    ],
  },
  {
    id: "redirects",
    label: "Redirects",
    description:
      "Old page addresses that forward to new ones. One is added for you when you change the slug of a page; remove one only if the old address should stop working.",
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
