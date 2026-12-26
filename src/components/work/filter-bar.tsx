"use client";

/** Filter words with a live count. On a phone they are one row that scrolls sideways. */
export function FilterBar({
  label,
  values,
  active,
  onChoose,
  count,
  noun,
}: {
  label: string;
  values: string[];
  active: string;
  onChoose: (value: string) => void;
  count: number;
  /** Singular and plural. */
  noun: [string, string];
}) {
  return (
    <div className="flex flex-col gap-x-10 gap-y-3 border-b border-line-strong lg:flex-row lg:items-end lg:justify-between">
      {/* "All" and a single other choice would show the same list. */}
      {values.length > 2 ? (
        <div role="group" aria-label={label} className="filter-words no-scrollbar">
          {values.map((value) => (
            <button key={value} type="button" aria-pressed={value === active} onClick={() => onChoose(value)} className="filter-word">
              {value}
            </button>
          ))}
        </div>
      ) : null}
      <p aria-live="polite" className="shrink-0 pb-4 text-[0.9375rem] tabular-nums text-ink-soft">
        {count} {count === 1 ? noun[0] : noun[1]}
      </p>
    </div>
  );
}
