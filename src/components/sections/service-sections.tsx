import type { CategoryKey, ServiceItem, ServiceSection } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";
import { ComparisonTable } from "@/components/shared/comparison-table";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import {
  Band,
  FilmOpening,
  Head,
  isPhoto,
  Outro,
  paragraphs,
  Picture,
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

const itemsOf = (section: ServiceSection): ServiceItem[] =>
  (section.items ?? []).filter((item) => item.title?.trim() || item.text?.trim());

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
  marketing: { scope: "mist", list: "white", reasons: "mist", steps: "white", table: "mist", text: "white" },
  software: { scope: "white", list: "mist", reasons: "white", steps: "white", table: "mist", text: "mist" },
  ecommerce: { scope: "mist", list: "white", reasons: "white", steps: "mist", table: "white", text: "white" },
};

/** Which kinds may carry the page's film break, in order of preference. */
const FILM_KINDS: Record<CategoryKey, Kind[]> = {
  marketing: ["text", "reasons"],
  software: ["steps", "text"],
  ecommerce: ["reasons", "text"],
};

export type PlannedSection = {
  section: ServiceSection;
  kind: Kind;
  tone: Tone;
  flush: boolean;
  film: boolean;
  again: boolean;
  eyebrow?: string;
};

/**
 * The rhythm of a page: every section's ground, one film break (never right after another dark
 * section), and a second setting for a kind that comes back.
 */
export function planSections(sections: ServiceSection[], area: CategoryKey, before: Tone): PlannedSection[] {
  const kinds = sections.map(kindOf);
  const labels = eyebrowsOf(sections, kinds);
  // A screenshot is too small for a film's place, so a section that has one keeps its light setting.
  // Software steps lay theirs over the film.
  const free = (i: number) => {
    const image = sections[i].image?.trim();
    return !image || isPhoto(image) || kinds[i] === "steps";
  };
  let film = -1;
  for (const kind of FILM_KINDS[area]) {
    film = kinds.findIndex((k, i) => k === kind && free(i) && (i > 0 || before !== "navy"));
    if (film >= 0) break;
  }

  const seen = new Set<Kind>();
  let last = before;
  return sections.map((section, i) => {
    const kind = kinds[i];
    const again = seen.has(kind);
    seen.add(kind);
    let tone: Tone = i === film ? "navy" : TONES[area][kind];
    // A text or a scope that comes back changes its ground as well as its setting.
    if (again && i !== film && (kind === "text" || kind === "scope")) tone = tone === "mist" ? "white" : "mist";
    const flush = tone === last && tone !== "navy";
    last = tone;
    return { section, kind, tone, flush, film: i === film, again, eyebrow: labels[i] };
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
function eyebrowsOf(sections: ServiceSection[], kinds: Kind[]): (string | undefined)[] {
  let left = 2;
  return sections.map((section, i) => {
    const label = section.eyebrow?.trim();
    if (!label || !left || (kinds[i] !== "text" && kinds[i] !== "table")) return undefined;
    left--;
    return sentenceCase(label);
  });
}

function Prose({ section, tone, slug, className }: Pick<LayoutProps, "section" | "tone" | "slug"> & { className?: string }) {
  const text = paragraphs(section.intro);
  const dark = tone === "navy";
  return (
    <div className={cn("max-w-[40rem]", className)}>
      <div className="space-y-5">
        {text.map((p, i) => (
          <p key={i} className={i === 0 && text.length > 1 ? "lead text-ink" : "text-lg leading-relaxed text-ink-soft"}>
            <RichInline text={p} light={dark} />
          </p>
        ))}
      </div>
      <Outro section={section} tone={tone} slug={slug} className="mt-9" />
    </div>
  );
}

/** A film with the words under it, a statement across the page, or one quiet column. */
function TextSection({ section, tone, flush, eyebrow, slug, media, film, again }: LayoutProps) {
  if (film) {
    return (
      <section className="on-dark bg-petrol-900 pb-[clamp(4.5rem,8vw,8rem)] text-white">
        <FilmOpening section={section} media={media} eyebrow={eyebrow} />
        <Container size="wide">
          <Prose section={section} tone="navy" slug={slug} className="lg:ml-[41.666%]" />
        </Container>
      </section>
    );
  }
  const src = section.image?.trim();
  const picture = src ? <Picture src={src} alt={section.imageAlt?.trim() ?? ""} back={media.photo} /> : null;
  if (again) {
    return (
      <Band tone={tone} flush={flush}>
        <div className={cn("grid gap-x-[6vw] gap-y-12", picture && "items-center lg:grid-cols-2")}>
          {picture}
          <div className={picture ? undefined : "lg:ml-[25%]"}>
            <Head section={{ ...section, intro: "" }} eyebrow={eyebrow} tone={tone} compact className="max-w-[40rem]" />
            <Prose section={section} tone={tone} slug={slug} className="mt-8" />
          </div>
        </div>
      </Band>
    );
  }
  return (
    <Band tone={tone} flush={flush}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2 className={cn(section.title.trim().length > 52 ? "display-2" : "display-1", "max-w-[20ch]")} data-m="lines">
        <Voices text={section.title} indent />
      </h2>
      <div className="mt-[clamp(2rem,4vw,4rem)] grid items-end gap-x-[6vw] gap-y-12 lg:grid-cols-12">
        <div className={cn("lg:col-span-5", !picture && "max-lg:hidden")}>{picture}</div>
        <Prose section={section} tone={tone} slug={slug} className="lg:col-span-7" />
      </div>
    </Band>
  );
}

/** One real <table>, so search engines read it as a table; see ComparisonTable for phones. */
function TableSection({ section, tone, flush, eyebrow, slug }: LayoutProps) {
  const { columns, rows } = tableOf(section);
  return (
    <Band tone={tone} flush={flush}>
      <Head section={section} eyebrow={eyebrow} tone={tone} />
      <ComparisonTable caption={section.title} columns={columns} rows={rows} className="mt-[clamp(2.5rem,5vw,5rem)]" />
      <Outro section={section} tone={tone} slug={slug} />
    </Band>
  );
}

const LAYOUTS: Record<CategoryKey, Record<Exclude<Kind, "table" | "text">, (props: LayoutProps) => React.ReactNode>> = {
  marketing: { scope: ReportScope, list: ReportList, reasons: ReportReasons, steps: ReportSteps },
  software: { scope: BlueprintScope, list: BlueprintList, reasons: BlueprintReasons, steps: BlueprintSteps },
  ecommerce: { scope: ShelfScope, list: ShelfList, reasons: ShelfReasons, steps: ShelfSteps },
};

/** One CMS-defined section of a service page, in the layout the editor picked and the area's own style. */
export function ServiceContentSection({
  area,
  plan,
  ...rest
}: { area: CategoryKey; plan: PlannedSection } & Pick<LayoutProps, "slug" | "accent" | "media">) {
  const { kind, ...planned } = plan;
  const props: LayoutProps = { ...rest, ...planned, items: itemsOf(plan.section) };
  if (kind === "table") return <TableSection {...props} />;
  if (kind === "text") return <TextSection {...props} />;
  const Layout = LAYOUTS[area][kind];
  return <Layout {...props} />;
}
