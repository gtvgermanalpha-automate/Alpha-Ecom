"use client";

import { cn } from "@/lib/utils";

/** Filter buttons with a live count. On a phone the buttons are one row that scrolls sideways. */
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
    <div className="flex flex-col gap-x-10 gap-y-4 lg:flex-row lg:items-center lg:justify-between">
      {/* "All" and a single other choice would show the same list. */}
      {values.length > 2 ? (
        <div
          role="group"
          aria-label={label}
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1.5 sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {values.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === active}
              onClick={() => onChoose(value)}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 text-[0.9375rem] font-medium transition-colors duration-200",
                value === active ? "bg-petrol-800 text-white" : "bg-wash text-ink hover:bg-line"
              )}
            >
              {value}
            </button>
          ))}
        </div>
      ) : null}
      <p aria-live="polite" className="shrink-0 text-[0.9375rem] tabular-nums text-ink-soft">
        {count} {count === 1 ? noun[0] : noun[1]}
      </p>
    </div>
  );
}
