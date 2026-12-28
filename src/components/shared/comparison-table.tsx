import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Comparison table used on service pages and in blog articles.
 * It is one real <table> (so search engines read it as a table), set as type between hairlines.
 * Below the `md` breakpoint each row is stacked, with the column name shown above each value
 * through `data-label`. With a single value column the headings stand once, above the rows.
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

  const pair = valueColumns.length === 1;

  return (
    <table className={cn("cmp", pair && "is-pair", className)}>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <thead className={pair ? undefined : "max-md:sr-only"}>
        <tr>
          {columns.map((col, i) => (
            <th key={`${col}-${i}`} scope="col">
              <RichInline text={col} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={`${row.label}-${r}`}>
            <th scope="row">
              <RichInline text={row.label} />
            </th>
            {valueColumns.map((col, i) => (
              <td key={`${col}-${i}`} data-label={pair ? undefined : col.replace(/\*/g, "")}>
                <RichInline text={row.cells?.[i] ?? ""} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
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
