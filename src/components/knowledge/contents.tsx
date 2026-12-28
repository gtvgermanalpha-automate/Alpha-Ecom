type Entry = { id: string; text: string; level: number };
type Branch = Entry & { parts: Branch[] };

/** Entries in page order -> each heading holding the smaller ones that follow it. */
function nest(entries: Entry[]): Branch[] {
  const top: Branch[] = [];
  const open: Branch[] = [];
  for (const entry of entries) {
    const branch = { ...entry, parts: [] };
    while (open.length && open[open.length - 1].level >= entry.level) open.pop();
    (open.length ? open[open.length - 1].parts : top).push(branch);
    open.push(branch);
  }
  return top;
}

function List({ branches }: { branches: Branch[] }) {
  return (
    <ul className="contents-list">
      {branches.map((b) => (
        <li key={b.id}>
          <a href={`#${b.id}`}>{b.text}</a>
          {b.parts.length ? <List branches={b.parts} /> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * Jump links to the sections of a long page, one under the other in reading order with the
 * smaller headings indented below their section. It stands beside the text, folded away on
 * smaller screens.
 */
export function Contents({ label, entries }: { label: string; entries: Entry[] }) {
  if (!entries.length) return null;
  const branches = nest(entries);
  return (
    <>
      <details className="contents-toggle border-y border-line-strong lg:hidden">
        <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 text-[1.25rem] tracking-[-0.025em] text-ink">
          {label}
          <span className="acc-mark !mt-0" aria-hidden />
        </summary>
        <nav aria-label={label} className="pb-6">
          <List branches={branches} />
        </nav>
      </details>
      <nav aria-label={label} className="hidden lg:block">
        <p className="font-serif text-[2.25rem] leading-none tracking-[-0.03em] text-ink">{label}</p>
        <div className="mt-5">
          <List branches={branches} />
        </div>
      </nav>
    </>
  );
}
