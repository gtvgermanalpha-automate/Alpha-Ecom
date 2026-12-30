import type { FieldSpec } from "@/lib/cms/validate";

type Guide = NonNullable<FieldSpec["guide"]>;

/**
 * "Where does this show up?" panel shown at the top of each dashboard section:
 * a diagram key (see components/admin/guide.tsx) plus numbered directions.
 * Services and Text sizes carry their guides on individual fields instead.
 */
export const COLLECTION_GUIDES: Record<string, Guide> = {
  settings: {
    diagram: "settings",
    title: "Site settings: details used all over the site",
    steps: [
      "Phone and email: the Contact page, the mobile menu and the footer.",
      "Address, office hours and time zone: the footer and the Contact page.",
      "Social links: the round icons in the footer. Use Add for a new network, the bin to remove one, and the arrows to change the order. Pick the network and paste the full page address.",
      "Announcement bar: the dark strip above the menu on every page. Empty its text to hide it.",
      "Name is the brand name used in page titles and the copyright line. Url is the live site address; do not change it unless the domain changes.",
    ],
  },
  home: {
    diagram: "homeHero",
    title: "Home page: the first screen visitors see",
    steps: [
      "The headline and the sentences under it.",
      "The two buttons.",
      "The moving picture. The marketing clip is built in. The websites clip plays after it; change it in this form, or empty the box to show the marketing clip alone; the matching word in the headline lights up with each clip. The names and summaries of the two service areas are edited under Section headings > Service areas.",
      "Further down this form: the large figures, the How we work button and the contact-form choices. The heading above each home page section is under Section headings.",
    ],
  },
  about: {
    diagram: "about",
    title: "About Alpha: the block on the Our Story page",
    steps: [
      "Image. The number and caption stand under the paragraphs, beside the founding year.",
      "Small label and title.",
      "Paragraphs. Add one item per paragraph.",
      "Tick-list: the short ticked points.",
      "The home page no longer shows this block; its figures panel has an About button that opens the Our Story page.",
    ],
  },
  sections: {
    diagram: "heading",
    title: "Section headings: the text above each block of the site",
    steps: [
      "Small label: the short line above the title. Only some blocks show it, so a page does not repeat labels over every heading.",
      "Title: the large heading.",
      "Intro line: the sentence under the heading.",
      "Each group below is one block. Its name says which pages show it.",
      "The first two groups are different: the menu titles in the top navigation, and the name and summary of the two service areas.",
      "Buttons and small labels, near the end, holds the wording of the buttons that repeat across the site.",
    ],
  },
  seo: {
    diagram: "seo",
    title: "SEO: how each page looks in Google",
    steps: [
      "SEO title: the blue link. \" | Alpha Digital Solutions\" is added automatically when there is room (Google cuts titles at about 60 characters), and never on the home page.",
      "Meta description: the grey text under it. This is also the text shown when the page is shared.",
    ],
  },
  pages: {
    diagram: "hero",
    title: "Page banners: the dark banner at the top of each inner page",
    steps: [
      "Banner title, with the small label above it.",
      "Banner intro line. The image is the photo behind the banner.",
      "Bottom banner title and text change the closing banner near the end of that page.",
      "The Contact page has one more group: the consultation card and the contact cards beside the form.",
    ],
  },
  footer: {
    diagram: "footer",
    title: "Footer: the bottom of every page",
    steps: [
      "Strip: the title, short text and button just above the footer.",
      "Newsletter heading.",
      "Link columns: each column has a heading and a list of links.",
    ],
  },
  legal: {
    diagram: "legal",
    title: "Legal pages: Privacy Policy and Terms & Conditions",
    steps: [
      "Last updated date, shown in the box on the left.",
      "Section title. The contents list on the left is built from these.",
      "Paragraphs. Start a line with \"- \" to make it a bullet point.",
    ],
  },
  capabilities: {
    diagram: "tabs",
    title: "Capabilities: not shown on the site at present",
    steps: [
      "These were the \"What we handle\" cards on the old home page. No page shows them now.",
      "The entries are kept so the section can return without retyping. Editing them changes nothing on the live site.",
    ],
  },
  "case-studies": {
    diagram: "caseStudy",
    title: "Case studies: the project cards",
    steps: [
      "The Photo fills the screen on the home page, the Case Studies page and the project's own page. Some projects show a short film until you choose a new Photo; from then on your Photo is shown. The first two results show as large figures beside it.",
      "Service: the label on the card and the filter button on the Case Studies page. The platform and its logo are optional and show on the project's page: for a website or SEO project choose Website or Google, or None.",
      "Title.",
      "Short text on the card. The longer text opens the project's page.",
      "Every card opens the project's own page. Full case study: paste the whole write-up from Google Docs, as with an article; it shows on that page.",
      "Order: the cards show in the order of the Case studies list. In that list, set a card's position with the number box or the arrows. The menu shows the first three and the home page the first five.",
    ],
  },
  testimonials: {
    diagram: "testimonial",
    title: "Testimonials: the client review cards",
    steps: [
      "Quote: the client's own words. Add only reviews that real clients gave.",
      "Service: pick what the review is about (SEO, PPC & Paid Social and so on). Reviews with a service show first.",
      "Rating: the number of stars (1 to 5).",
      "Name, role and company. Initials show in the round badge.",
      "The heading and the line beside the Google stars are edited under Section headings > Testimonials.",
    ],
  },
  insights: {
    diagram: "blogCard",
    title: "Articles: the Knowledge page, the home page and the menu",
    steps: [
      "Image: used on the card and behind the article's banner. Add an image description for search engines and screen readers.",
      "Reading time. The topic and date show on the article page, not on the card.",
      "Title.",
      "Summary: the short text on the card.",
      "Body: one text box for the whole article. Paste it from Google Docs; headings, bullets, tables, bold and links are kept. Use Heading 2 for sections and Heading 3 for the parts inside them: the contents list indents Heading 3. Use Insert image for pictures.",
      "Order matters: the first article is the large lead story on the Knowledge page, the first three appear in the Knowledge menu, and the home page list follows the same order. A new article is added at the end; use the arrows in the list to move it up.",
    ],
  },
  faqs: {
    diagram: "faq",
    title: "FAQs: the question list on the home, Services and Contact pages",
    steps: [
      "The heading is edited under Section headings.",
      "Question and answer. One entry per question, shown in the order of this list.",
    ],
  },
  "why-us": {
    diagram: "featureCards",
    title: "Why-us points: the reasons listed on the Our Story page",
    steps: ["Icon.", "Title.", "Description."],
  },
  process: {
    diagram: "steps",
    title: "Process steps: the \"How we work\" steps on the home page",
    steps: [
      "Number.",
      "Title.",
      "Description.",
      "The heading is under Section headings; the button under the steps is under Home page.",
    ],
  },
  "logo-bar": {
    diagram: "badges",
    title: "Moving bar: under the home page banner",
    steps: [
      "Each entry is one tool in the bar: its logo with its name beside it.",
      "Upload the tool's own logo (SVG, or a PNG at least 512 pixels wide). Without one, the stand-in icon shows.",
      "The order of this list is the order in the bar.",
    ],
  },
  awards: {
    diagram: "badges",
    title: "Awards & badges: not shown on the site at present",
    steps: [
      "No page shows the badge row now. The entries are kept so it can return without retyping.",
      "Editing them changes nothing on the live site.",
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
