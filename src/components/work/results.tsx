import { cn } from "@/lib/utils";
import { Counter } from "@/components/shared/counter";

export type Result = { label: string; value: string };

/** Results with both a value and a label; the dashboard can hold half-filled ones. */
export const filledResults = (results?: Result[]) =>
  (results ?? []).filter((r) => r.value?.trim() && r.label?.trim());

/** Counts up when the value is one whole number ("+212%"); anything else ("4.6x", "Achieved") stands as written. */
function Value({ value }: { value: string }) {
  const m = /^([^\d]*)(\d[\d,]*)([^\d]*)$/.exec(value);
  const number = m ? Number(m[2].replace(/,/g, "")) : NaN;
  if (m && number.toLocaleString("en-GB") === m[2] && value.length <= 6)
    return <Counter value={number} prefix={m[1]} suffix={m[3]} />;
  // Words are set smaller than figures, on the same baseline.
  return value.length > 6 ? <span className="text-[0.62em] tracking-[-0.035em]">{value}</span> : <>{value}</>;
}

/** A project's result figures, exactly as entered in the dashboard. */
export function Results({
  results,
  size = "row",
  className,
}: {
  results: Result[];
  /** "band" is the full-width strip on the project's own page. */
  size?: "row" | "band";
  className?: string;
}) {
  if (!results.length) return null;
  return (
    <dl
      className={cn(
        size === "band"
          ? "grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:gap-x-10"
          : "flex flex-wrap gap-x-10 gap-y-6",
        className
      )}
    >
      {results.map((r, i) => (
        // Label first for screen readers, figure first on screen.
        <div key={i} className={cn("flex flex-col-reverse justify-end", size === "row" && "max-w-[12rem]")}>
          <dt className={cn("mt-2 leading-snug text-ink-soft", size === "row" && "text-[0.9375rem]")}>{r.label}</dt>
          <dd className={cn("whitespace-nowrap text-ink", size === "band" ? "figure" : "display-1")}>
            <Value value={r.value.trim()} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
