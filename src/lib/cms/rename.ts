import { collections } from "@/lib/cms/registry";
import { readCollection, writeCollection } from "@/lib/cms/store";

/**
 * When an entry's slug changes, its page moves (for example /services/old to /services/new).
 * This keeps the site whole: links to the old address in any content file are rewritten, and,
 * for real pages, the old address is added to the redirects list so it forwards to the new one.
 */

export const REDIRECTS_FILE = "src/content/redirects.json";

export type Redirect = { from: string; to: string };

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A pattern for `<prefix><slug>` that does not match a longer slug (shopify vs shopify-plus). */
export function linkPattern(prefix: string, slug: string) {
  return new RegExp(`${escape(prefix)}${escape(slug)}(?![a-z0-9-])`, "g");
}

/** Replace links to the old address in every string of a JSON value. Returns the new value and a count. */
export function rewriteLinks<T>(value: T, prefix: string, from: string, to: string): { value: T; count: number } {
  const re = linkPattern(prefix, from);
  let count = 0;
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") {
      return v.replace(re, () => {
        count++;
        return `${prefix}${to}`;
      });
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object") {
      return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  const out = walk(value) as T;
  return { value: out, count };
}

/** Add old -> new to the redirects, point older redirects straight at the new address, and drop loops. */
export function addRedirect(list: Redirect[], from: string, to: string): Redirect[] {
  const next = list
    .map((r) => (r.to === from ? { ...r, to } : r))
    .filter((r) => r.from !== to && r.from !== r.to);
  if (!next.some((r) => r.from === from)) next.push({ from, to });
  return next;
}

/**
 * After the renamed entry itself has been saved: update links in the other content files and,
 * when the entry is a page, record the redirect. Returns the files it changed.
 */
export async function applyRename(opts: {
  skipFile: string;
  prefix: string;
  redirect: boolean;
  from: string;
  to: string;
}): Promise<string[]> {
  const changed: string[] = [];
  const { prefix, from, to } = opts;

  if (opts.redirect) {
    const { data } = await readCollection<Redirect[]>(REDIRECTS_FILE).catch(() => ({ data: [] as Redirect[] }));
    const list = addRedirect(Array.isArray(data) ? data : [], `${prefix}${from}`, `${prefix}${to}`);
    await writeCollection(REDIRECTS_FILE, list, null, `CMS: forward ${prefix}${from} to ${prefix}${to}`);
    changed.push(REDIRECTS_FILE);
  }

  const files = [...new Set(collections.map((c) => c.file))].filter(
    (f) => f !== opts.skipFile && f !== REDIRECTS_FILE
  );
  for (const file of files) {
    const { data, sha } = await readCollection(file);
    const { value, count } = rewriteLinks(data, prefix, from, to);
    if (!count) continue;
    await writeCollection(file, value, sha, `CMS: update links to ${prefix}${to}`);
    changed.push(file);
  }
  return changed;
}
