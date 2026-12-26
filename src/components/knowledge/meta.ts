/** The dashboard's date is free text ("16 December 2026"): YYYY-MM-DD when it reads as a date, else undefined. */
export function isoDate(date?: string): string | undefined {
  const d = date?.trim() ? new Date(date) : null;
  if (!d || Number.isNaN(d.getTime())) return undefined;
  // Local parts, not toISOString(): that can move the date by a day.
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}

/** An article's title for `Voices`: "Subject: the promise" turns at its colon. */
export const titleVoices = (title: string) => title.replace(/:\s+/, ":\n");
