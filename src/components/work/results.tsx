import { cn } from "@/lib/utils";

export type Result = { label: string; value: string };

/** Results with both a value and a label; the dashboard can hold half-filled ones. */
export const filledResults = (results?: Result[]) =>
  (results ?? []).filter((r) => r.value?.trim() && r.label?.trim());

/** A project's result figures, exactly as entered in the dashboard. */
export function Results({
  results,
  size = "row",
  className,
}: {
  results: Result[];
  /** "wall" is the run of very large figures on the project's own page. */
  size?: "row" | "wall";
  className?: string;
}) {
  if (!results.length) return null;
  const wall = size === "wall";
  return (
    <dl className={cn(wall ? "result-wall" : "flex flex-wrap gap-x-10 gap-y-6", className)}>
      {results.map((r, i) => {
        // A word such as "Achieved" is wider than a figure, so it is set smaller on the same line.
        const word = r.value.trim().length > 6;
        return (
          // Label first for screen readers, figure first on screen.
          <div key={i} className={cn("flex flex-col-reverse justify-end", !wall && "max-w-[12rem]")}>
            <dt className={cn("leading-snug text-ink-soft", wall ? "mt-4 max-w-[17rem] text-lg" : "mt-2 text-[0.9375rem]")}>{r.label}</dt>
            <dd className={cn("whitespace-nowrap font-serif leading-[0.86] tracking-[-0.04em] text-ink", wall ? "result-figure" : "text-[clamp(2.75rem,4.2vw,4.5rem)]", word && "is-word")}>
              {r.value.trim()}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
