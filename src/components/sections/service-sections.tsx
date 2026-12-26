import type { CategoryKey, ServiceItem, ServiceSection } from "@/lib/content";
import { serviceIconFor } from "@/lib/service-icons";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import {
  flushClass,
  Head,
  Outro,
  paragraphs,
  SectionShot,
  type LayoutProps,
  type Tone,
} from "@/components/services/parts";
import { ReportList, ReportReasons, ReportScope, ReportSteps } from "@/components/services/report";
import { BlueprintList, BlueprintReasons, BlueprintScope, BlueprintSteps } from "@/components/services/blueprint";
import { ShelfList, ShelfReasons, ShelfScope, ShelfSteps } from "@/components/services/shelf";

/**
 * What a section turns out to be: the layout picked in the CMS, checked against what it holds.
 * "Cards" splits in two: up to four points are reasons, more are the full scope of the service.
 */
type Kind = "scope" | "reasons" | "list" | "steps" | "table" | "text";

const itemsOf = (section: ServiceSection): ServiceItem[] => {
  const items = (section.items ?? []).filter((item) => item.title?.trim() || item.text?.trim());
  // Icons are guessed from the titles. When one title gives no clue, every guess is a tick,
  // so a section never mixes ticks with pictures.
  const unclear = items.some((item) => serviceIconFor(item.title ?? "", item.icon) === "check");
  return unclear ? items.map((item) => ({ ...item, icon: item.icon && item.icon !== "Auto" ? item.icon : "check" })) : items;
};

const tableOf = (section: ServiceSection) => ({
  columns: (section.tableColumns ?? []).filter((c) => c.trim()),
  rows: (section.tableRows ?? []).filter((r) => r.label?.trim()),
});

function kindOf(section: ServiceSection): Kind {
  const style = (section.style || "Cards").toLowerCase();
  if (style === "table") {
    const { columns, rows } = tableOf(section);
    return columns.length > 1 && rows.length ? "table" : "text";
  }
  const count = itemsOf(section).length;
  if (style === "text" || !count) return "text";
  if (style === "list" || style === "steps") return style;
  return count > 4 ? "scope" : "reasons";
}

// The ground each kind of section stands on, per area.
const TONES: Record<CategoryKey, Record<Kind, Tone>> = {
  marketing: { scope: "white", list: "white", reasons: "mist", steps: "white", table: "mist", text: "luster" },
  software: { scope: "white", list: "mist", reasons: "white", steps: "navy", table: "mist", text: "luster" },
  ecommerce: { scope: "luster", list: "white", reasons: "white", steps: "mist", table: "mist", text: "luster" },
};

/** The ground of every section of a page, in order. The dark one is used once per page. */
export function sectionTones(sections: ServiceSection[], area: CategoryKey): Tone[] {
  let dark = false;
  return sections.map((section) => {
    const tone = TONES[area][kindOf(section)];
    if (tone !== "navy") return tone;
    if (dark) return "mist";
    dark = true;
    return tone;
  });
}

// Labels typed in capitals are shown in sentence case; these stay as they are.
const ACRONYMS = /^(AI|SEO|PPC|AEO|GEO|B2B|FAQ|UK|US)$/;
const sentenceCase = (label: string) => {
  if (label !== label.toUpperCase()) return label;
  const words = label
    .split(" ")
    .map((w) => (ACRONYMS.test(w.replace(/[^A-Z0-9]/g, "")) ? w : w.toLowerCase()))
    .join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * The small labels to show, in order. Only text and table sections use one (there it names the
 * topic; elsewhere the layout already says "what you get" or "how it works"), two per page at most.
 */
export function sectionEyebrows(sections: ServiceSection[]): (string | undefined)[] {
  let left = 2;
  return sections.map((section) => {
    const kind = kindOf(section);
    const label = section.eyebrow?.trim();
    if (!label || !left || (kind !== "text" && kind !== "table")) return undefined;
    left--;
    return sentenceCase(label);
  });
}

/** Heading on the left, the paragraphs on the right. */
function TextSection({ section, tone, flush, eyebrow, slug }: LayoutProps) {
  const text = paragraphs(section.intro);
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
        <Head section={{ ...section, intro: "" }} eyebrow={eyebrow} tone={tone} compact className="lg:col-span-5" />
        <div className="lg:col-span-7">
          <div className="max-w-2xl space-y-5">
            {text.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0 && text.length > 1
                    ? "text-xl font-medium leading-relaxed tracking-tight text-ink"
                    : "text-lg leading-relaxed text-ink-soft"
                }
              >
                <RichInline text={p} />
              </p>
            ))}
          </div>
          <Outro section={section} tone={tone} slug={slug} className="mt-8" />
        </div>
      </div>
      <SectionShot section={section} sizes="(min-width: 1024px) 60rem, 100vw" className="mt-12" />
    </Section>
  );
}

/** One real <table>, so search engines read it as a table; see ComparisonTable for phones. */
function TableSection({ section, tone, flush, eyebrow, slug }: LayoutProps) {
  const { columns, rows } = tableOf(section);
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <Head section={section} eyebrow={eyebrow} tone={tone} />
      <ComparisonTable caption={section.title} columns={columns} rows={rows} className="mt-10" />
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

const LAYOUTS: Record<CategoryKey, Record<Exclude<Kind, "table" | "text">, (props: LayoutProps) => React.ReactNode>> = {
  marketing: { scope: ReportScope, list: ReportList, reasons: ReportReasons, steps: ReportSteps },
  software: { scope: BlueprintScope, list: BlueprintList, reasons: BlueprintReasons, steps: BlueprintSteps },
  ecommerce: { scope: ShelfScope, list: ShelfList, reasons: ShelfReasons, steps: ShelfSteps },
};

/** One CMS-defined section of a service page, in the layout the editor picked and the area's own style. */
export function ServiceContentSection({ area, ...props }: Omit<LayoutProps, "items"> & { area: CategoryKey }) {
  const kind = kindOf(props.section);
  const items = itemsOf(props.section);
  if (kind === "table") return <TableSection {...props} items={items} />;
  if (kind === "text") return <TextSection {...props} items={items} />;
  const Layout = LAYOUTS[area][kind];
  return <Layout {...props} items={items} />;
}
