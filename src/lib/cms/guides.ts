import type { FieldSpec } from "@/lib/cms/validate";

type Guide = NonNullable<FieldSpec["guide"]>;

/**
 * "Where does this show up?" panel shown at the top of each dashboard section:
 * a diagram key (see components/admin/guide.tsx) plus numbered directions.
 * Marketplaces and Text sizes carry their guides on individual fields instead.
 */
export const COLLECTION_GUIDES: Record<string, Guide> = {
  settings: {
    diagram: "settings",
    title: "Site settings: details used all over the site",
    steps: [
      "Phone and email: the footer, the Contact page and the closing block of every page.",
      "Address, office hours and time zone: the footer and the Contact page.",
      "Social links: the footer. An empty one is hidden.",
      "Name is the brand name used in page titles. Url is the live site address; do not change it unless the domain changes.",
    ],
  },
  home: {
    diagram: "homeHero",
    title: "Home page: the first screen visitors see",
    steps: [
      "Title: the large headline.",
      "Subtitle: the short text beside the headline.",
      "Primary and secondary buttons. The film behind them is fixed.",
      "Interest, budget and source options: the choices in the contact form and in the closing block of every page.",
    ],
  },
  about: {
    diagram: "about",
    title: "About: the About page, and the figures on the home page",
    steps: [
      "Title: the large line at the start of the story.",
      "Paragraphs. Add one item per paragraph.",
      "Figures: also shown on the home page. Only enter numbers you can prove.",
      "Principles: the promises on the dark part of the page.",
    ],
  },
  sections: {
    diagram: "heading",
    title: "Section headings: the text above each block",
    steps: [
      "Title: the large heading.",
      "Intro line: the sentence beside or under the heading. Leave it empty to hide it.",
      "Each group below is one block (Services, Platforms, Work, Questions and so on).",
    ],
  },
  seo: {
    diagram: "seo",
    title: "SEO: how each page looks in Google",
    steps: [
      "SEO title: the blue link. \" | Alpha Digital Solutions\" is added automatically, except on the home page.",
      "Meta description: the grey text under it. This is also the text shown when the page is shared.",
    ],
  },
  pages: {
    diagram: "hero",
    title: "Page headings: the top of each inner page",
    steps: [
      "Title: the main heading of the page.",
      "Intro line beside it.",
      "Closing title and text change the closing block at the end of that page. Leave them empty to use the standard one.",
    ],
  },
  footer: {
    diagram: "footer",
    title: "Footer: the bottom of every page",
    steps: [
      "Text under the logo.",
      "Newsletter heading.",
      "The links are built from your services and platforms, so they are always up to date.",
    ],
  },
  legal: {
    diagram: "legal",
    title: "Legal pages: Privacy Policy and Terms & Conditions",
    steps: [
      "Last updated date, shown in the box on the left.",
      "Section title. The numbered list on the left is built from these.",
      "Paragraphs. Start a line with \"- \" to make it a bullet point.",
    ],
  },
  services: {
    diagram: "service",
    title: "Services: the five main services",
    steps: [
      "Title and summary: the top of the service page. Line: the short text in the menu.",
      "Visual: the example picture beside the title.",
      "Items: the list of what you do. Shown on the service page, the Services page and the home page.",
      "Deliverables: what the client has at the end. Questions: the list near the end of the page.",
    ],
  },
  solutions: {
    diagram: "service",
    title: "Solutions: the problems on the Solutions page",
    steps: [
      "Situation: the sentence a customer would say. Name and summary: the heading and text of that part.",
      "The number in front of each step is added automatically.",
      "Steps: what you would do, in order. Services: buttons to the matching pages.",
    ],
  },
  "case-studies": {
    diagram: "caseStudy",
    title: "Work: the large project presentations",
    steps: [
      "Picture: choose one of the drawn examples, or Picture to upload your own.",
      "Kind: Client project or Concept demonstration. A concept is always labeled as one.",
      "Title.",
      "Excerpt: the short text beside the picture. Results only appear for a client project.",
    ],
  },
  testimonials: {
    diagram: "testimonial",
    title: "Client reviews",
    steps: [
      "Quote, in the client's own words.",
      "Only add reviews a real client has written and agreed to. The block stays hidden while this list is empty.",
      "Name, role and company.",
    ],
  },
  insights: {
    diagram: "blogCard",
    title: "Guides: the articles",
    steps: [
      "Image: used on the card and at the top of the article.",
      "Category, date and reading time.",
      "Title.",
      "Excerpt: the short text on the card.",
      "Body: one text box for the whole article. Paste it from Google Docs; headings, bullets, tables, bold and links are kept. Use Insert image for pictures.",
    ],
  },
  faqs: {
    diagram: "faq",
    title: "Questions: the list on the home, Services and Contact pages",
    steps: [
      "The heading is edited under Section headings.",
      "Question and answer. One entry per question.",
    ],
  },
  offices: {
    diagram: "flags",
    title: "Countries you work with",
    steps: [
      "Flag: the two-letter country code (US, GB, AE).",
      "Country name, as shown in the footer and on the Contact page.",
    ],
  },
  "why-us": {
    diagram: "reasons",
    title: "Why Alpha Digital Solutions: the reasons on the home and About pages",
    steps: [
      "Title.",
      "Description.",
    ],
  },
  process: {
    diagram: "steps",
    title: "Approach: the five steps",
    steps: [
      "Number.",
      "Title.",
      "Description, with what the client gets shown in the highlighted step.",
    ],
  },
};

/** Guide for one group of fields inside the SEO section. */
export const SHARE_GUIDE: Guide = {
  diagram: "share",
  title: "Social sharing preview: the card shown when the home page is shared",
  steps: [
    "Preview image (1200 x 630 px). Used for every page.",
    "Preview title.",
    "Preview description. Other pages use their own SEO title and description here.",
  ],
};
