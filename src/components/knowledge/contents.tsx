type Entry = { id: string; text: string };

function List({ entries }: { entries: Entry[] }) {
  return (
    <ul className="contents-list">
      {entries.map((e) => (
        <li key={e.id}>
          <a href={`#${e.id}`}>{e.text}</a>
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
      <details className="contents-toggle border-y border-line-strong lg:hidden">
        <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 text-[1.1875rem] tracking-[-0.025em] text-ink">
          {label}
          <span className="acc-mark !mt-0" aria-hidden />
        </summary>
        <nav aria-label={label} className="pb-6">
          <List entries={entries} />
        </nav>
      </details>
      <nav aria-label={label} className="hidden lg:block">
        <p className="font-serif text-[2.25rem] leading-none tracking-[-0.03em] text-ink">{label}</p>
        <div className="mt-5">
          <List entries={entries} />
        </div>
      </nav>
    </>
  );
}
