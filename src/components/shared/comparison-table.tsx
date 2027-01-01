import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Comparison table used on service pages and in blog articles.
 * It is one real <table> (so search engines read it as a table); below the `md`
 * breakpoint each row turns into a stacked card, with the column name shown
 * above each value through `data-label`.
 */
export function ComparisonTable({
  caption,
  columns,
  rows,
  className,
}: {
  /** Read by screen readers and search engines; not shown. */
  caption?: string;
  /** Column headings. The first sits above the row names and may be empty. */
  columns: string[];
  rows: { label: string; cells?: string[] }[];
  className?: string;
}) {
  const valueColumns = columns.slice(1);
  if (!valueColumns.length || !rows.length) return null;

  return (
    <div className={cn("overflow-clip rounded-[clamp(1.25rem,2.4vw,2.25rem)] bg-white text-ink", className)}>
      <table className="w-full border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="max-md:sr-only">
          <tr className="bg-night text-white">
            {columns.map((col, i) => (
              <th
                key={`${col}-${i}`}
                scope="col"
                className={cn("px-6 py-5 align-bottom font-display text-[1.125rem] font-[500] leading-snug tracking-[-0.02em] lg:px-8 lg:py-6", i === 0 && "w-[18%]")}
              >
                <RichInline text={col} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr
              key={`${row.label}-${r}`}
              className="border-t border-line transition-colors duration-200 hover:bg-[#f5f7fb] max-md:block max-md:px-5 max-md:py-5 max-md:first:border-t-0"
            >
              <th
                scope="row"
                className="px-6 py-5 align-top text-base font-[600] text-ink lg:px-8 max-md:block max-md:px-0 max-md:pb-3 max-md:pt-0 max-md:text-lg"
              >
                <RichInline text={row.label} />
              </th>
              {valueColumns.map((col, i) => (
                <td
                  key={`${col}-${i}`}
                  data-label={col.replace(/\*/g, "")}
                  className="px-6 py-5 align-top text-base leading-relaxed text-body lg:px-8 max-md:block max-md:px-0 max-md:py-2 max-md:before:mb-0.5 max-md:before:block max-md:before:text-[0.8125rem] max-md:before:font-[540] max-md:before:text-ink max-md:before:content-[attr(data-label)]"
                >
                  <RichInline text={row.cells?.[i] ?? ""} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A blog body line that is a table row: "| cell | cell | cell |". */
export const isTableLine = (block: string) => block.trim().startsWith("|");

/** "| a | b | c |" -> ["a", "b", "c"]. */
const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

/** Consecutive table lines -> columns + rows. A "|---|---|" divider line is ignored. */
export function parseTableLines(lines: string[]): {
  columns: string[];
  rows: { label: string; cells: string[] }[];
} {
  const parsed = lines.map(splitRow).filter((cells) => !cells.every((c) => /^:?-{2,}:?$/.test(c) || c === ""));
  const [head = [], ...body] = parsed;
  // Row names and headings are already bold in the table, so drop "**" around them.
  const plain = (s: string) => s.replace(/^\*\*(.+)\*\*$/, "$1");
  return {
    columns: head.map(plain),
    rows: body.map(([label = "", ...cells]) => ({ label: plain(label), cells })),
  };
}
