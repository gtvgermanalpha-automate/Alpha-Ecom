import { ChevronDown } from "lucide-react";

type Entry = { id: string; text: string };

function List({ entries }: { entries: Entry[] }) {
  return (
    <ul className="contents-list border-l border-line">
      {entries.map((e) => (
        <li key={e.id}>
          <a
            href={`#${e.id}`}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[0.9375rem] leading-snug text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
          >
            {e.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Jump links to the sections of a long page: a list beside the text, folded away on smaller screens. */
export function Contents({ label, entries }: { label: string; entries: Entry[] }) {
  if (!entries.length) return null;
  return (
    <>
      <details className="contents-toggle border-y border-line lg:hidden">
        <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 font-semibold text-ink">
          {label}
          <ChevronDown className="size-5 shrink-0 text-ink-soft transition-[rotate] duration-200" aria-hidden />
        </summary>
        <nav aria-label={label} className="pb-6">
          <List entries={entries} />
        </nav>
      </details>
      <nav aria-label={label} className="hidden lg:block">
        <p className="font-semibold text-ink">{label}</p>
        <div className="mt-4">
          <List entries={entries} />
        </div>
      </nav>
    </>
  );
}
