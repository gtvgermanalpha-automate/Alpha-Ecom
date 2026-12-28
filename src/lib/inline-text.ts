/**
 * The small set of marks used inside CMS paragraphs, shared by the site (which
 * shows them) and the dashboard (which writes them):
 *   **bold**   *italic*   __underline__   [link text](address)
 */

/** Groups: 1 bold, 2 underline, 3 italic, 4 link text, 5 link address. */
export const INLINE =
  /\*\*(.+?)\*\*(?!\*)|__(.+?)__(?!_)|\*((?:[^*\s]|\*\*[^*]+\*\*)(?:[^*]|\*\*[^*]+\*\*)*?)\*(?!\*)|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** The words without their marks: for search descriptions, structured data and counting length. */
export function plainInline(text: string): string {
  return text.replace(INLINE, (_, bold, underline, italic, label) =>
    plainInline(bold ?? underline ?? italic ?? label)
  );
}

/**
 * Whether a dashboard field holds paragraphs that take these marks. Every "text" field does
 * unless it is marked `plain`; lists do when marked `rich` or edited as one long text.
 * A new "text" field must therefore be shown on the site through RichInline, or be marked `plain`.
 */
export const isRichField = (f: { type: string; plain?: boolean; rich?: boolean; longText?: boolean }) =>
  f.type === "text" ? !f.plain : f.type === "string[]" && Boolean(f.rich || f.longText);

export type Edit = { value: string; start: number; end: number };
export type Mark = "bold" | "italic" | "underline";

const count = (s: string, c: string) => s.split(c).length - 1;

/** Turn a mark on or off for the selected words. The words stay selected, so marks can be combined. */
export function toggleMark(value: string, start: number, end: number, mark: Mark): Edit {
  const picked = value.slice(start, end);
  // Each line is its own paragraph, so a selection over several lines is marked line by line.
  if (picked.trim().includes("\n")) {
    const next = picked
      .split("\n")
      .map((line) => {
        const prefix = /^\s*(?:- |#{2,4} )?/.exec(line)?.[0] ?? "";
        const words = line.slice(prefix.length);
        return words.trim() ? prefix + toggleMark(words, 0, words.length, mark).value : line;
      })
      .join("\n");
    return { value: value.slice(0, start) + next + value.slice(end), start, end: start + next.length };
  }

  let s = start + (picked.length - picked.trimStart().length);
  let e = Math.max(s, end - (picked.length - picked.trimEnd().length));
  // Marks caught in the selection belong around it, when they wrap all of it.
  const inside = /^([*_]+)([^*_]+)([*_]+)$/.exec(value.slice(s, e));
  if (inside && inside[1].length === inside[3].length) {
    s += inside[1].length;
    e -= inside[3].length;
  }
  const words = value.slice(s, e) || `${mark} text`;

  // Marks already around the words.
  let before = /[*_]*$/.exec(value.slice(0, s))?.[0] ?? "";
  let after = /^[*_]*/.exec(value.slice(e))?.[0] ?? "";
  if (count(before, "*") !== count(after, "*") || count(before, "_") !== count(after, "_")) before = after = "";
  const stars = count(before, "*");
  const on = { bold: stars >= 2, italic: stars % 2 === 1, underline: count(before, "_") >= 2 };
  on[mark] = !on[mark];

  const open = (on.underline ? "__" : "") + (on.bold ? "**" : "") + (on.italic ? "*" : "");
  const close = (on.italic ? "*" : "") + (on.bold ? "**" : "") + (on.underline ? "__" : "");
  const from = s - before.length;
  return {
    value: value.slice(0, from) + open + words + close + value.slice(e + after.length),
    start: from + open.length,
    end: from + open.length + words.length,
  };
}

/** Link the selected words to an address; the words stay selected. */
export function insertLink(value: string, start: number, end: number, address: string): Edit {
  const picked = value.slice(start, end);
  const words = picked.trim();
  const s = start + (words ? picked.indexOf(words) : 0);
  const label = words || "link text";
  return {
    value: `${value.slice(0, s)}[${label}](${address})${value.slice(words ? s + words.length : end)}`,
    start: s + 1,
    end: s + 1 + label.length,
  };
}

const OWN_SITE = /^(?:https?:\/\/)?(?:www\.)?alphadigitalsol\.com(?=[/?#]|$)/i;

/** What was typed -> an address the site accepts, or null. Pages of this site become /page. */
export function linkAddress(typed: string): string | null {
  const url = typed.trim().replace(/\(/g, "%28").replace(/\)/g, "%29");
  if (!url || /\s/.test(url)) return null;
  if (OWN_SITE.test(url)) {
    const path = url.replace(OWN_SITE, "");
    return path.startsWith("/") ? path : `/${path}`;
  }
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url)) return url;
  if (/^[^@/]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(url)) return `mailto:${url}`;
  // A website typed without https://
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(url) ? `https://${url}` : null;
}
