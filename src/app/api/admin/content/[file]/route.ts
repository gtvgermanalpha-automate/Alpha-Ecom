import { NextResponse } from "next/server";

import { getCollection } from "@/lib/cms/registry";
import { type FieldSpec } from "@/lib/cms/validate";
import { readCollection, writeCollection } from "@/lib/cms/store";
import { slugify } from "@/lib/cms/limits";
import { applyRename, linkPattern, rewriteLinks } from "@/lib/cms/rename";
import { GitHubConfigError, GitHubConflictError } from "@/lib/github";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ file: string }> };

const json = (data: unknown, status = 200) => NextResponse.json(data, { status });

function handle(err: unknown) {
  if (err instanceof GitHubConflictError) return json({ error: err.message }, 409);
  if (err instanceof GitHubConfigError) return json({ error: err.message }, 503);
  return json({ error: err instanceof Error ? err.message : "Unexpected error" }, 500);
}

/** Fields that hold an image path: a new entry starts with the placeholder picture, not text. */
const IMAGE_KEYS = new Set(["image", "logo", "marketplaceLogo"]);
const PLACEHOLDER_IMAGE = "/images/placeholder.svg";

/** Build a minimal entry that satisfies the collection's required fields. */
function defaultValue(f: FieldSpec): unknown {
  switch (f.type) {
    case "string":
    case "text":
      if (IMAGE_KEYS.has(f.key)) return f.required ? PLACEHOLDER_IMAGE : "";
      // Formatted fields need a value that passes their own check.
      if (f.format === "hex") return "#111144";
      if (f.format === "slug") return "new-entry";
      if (f.format === "email" || f.format === "url") return "";
      if (f.format === "path") return "/";
      // A dropdown with a named empty choice (for example None) starts on that choice.
      if (f.enum) return f.emptyLabel !== undefined && !f.required ? "" : f.enum[0];
      return f.required ? "Untitled" : "";
    case "number":
      return 0;
    case "boolean":
      return false;
    case "string[]":
      return [];
    case "object":
      return Object.fromEntries((f.fields ?? []).map((sf) => [sf.key, defaultValue(sf)]));
    case "object[]":
      return [];
    default:
      return "";
  }
}

export async function GET(_req: Request, { params }: Params) {
  const col = getCollection((await params).file);
  if (!col) return json({ error: "unknown_collection" }, 404);
  try {
    const { data, sha } = await readCollection(col.file);
    return json({
      data,
      sha,
      mode: col.mode,
      idField: col.idField,
      pagePath: col.pagePath,
      pageRedirects: col.pageRedirects,
      fields: col.fields,
      label: col.label,
      guide: col.guide,
    });
  } catch (e) {
    return handle(e);
  }
}

export async function PUT(req: Request, { params }: Params) {
  const col = getCollection((await params).file);
  if (!col) return json({ error: "unknown_collection" }, 404);
  const body = await req.json().catch(() => null);
  if (!body) return json({ error: "invalid_json" }, 400);

  try {
    if (col.mode === "object") {
      const v = col.validate(body.data);
      if (!v.ok) return json({ errors: v.errors }, 422);
      await writeCollection(col.file, body.data, body.sha ?? null, `CMS: update ${col.label}`);
      return json({ ok: true });
    }

    // list mode — replace (or append) the entry matched by idField
    const idField = col.idField ?? "slug";
    const entry = body.entry as Record<string, unknown> | undefined;
    if (!entry || typeof entry[idField] !== "string") return json({ error: "missing_entry" }, 400);

    const newId = String(entry[idField]).trim();
    entry[idField] = newId;
    // The id the entry was opened with; when it differs from the saved one, the entry is renamed.
    const original = typeof body.originalSlug === "string" && body.originalSlug ? body.originalSlug : newId;

    const { data } = await readCollection<Record<string, unknown>[]>(col.file);
    let arr = Array.isArray(data) ? data.slice() : [];
    const idx = arr.findIndex((e) => e?.[idField] === original);
    const renamed = idx >= 0 && original !== newId;
    if (renamed && arr.some((e, i) => i !== idx && e?.[idField] === newId)) {
      return json({ errors: [`The slug "${newId}" is already used by another entry. Choose a different one.`] }, 422);
    }
    if (idx >= 0) arr[idx] = entry;
    else arr.push(entry);

    const v = col.validate(arr);
    if (!v.ok) return json({ errors: v.errors }, 422);

    // Links between entries of this same file (an article linking another) move with it.
    if (renamed && col.pagePath && linkPattern(col.pagePath, original).test(JSON.stringify(arr))) {
      arr = rewriteLinks(arr, col.pagePath, original, newId).value;
    }
    await writeCollection(
      col.file,
      arr,
      body.sha ?? null,
      renamed ? `CMS: rename ${col.label}/${original} to ${newId}` : `CMS: update ${col.label}/${newId}`
    );

    let updated: string[] = [];
    if (renamed && col.pagePath) {
      updated = await applyRename({
        skipFile: col.file,
        prefix: col.pagePath,
        redirect: Boolean(col.pageRedirects),
        from: original,
        to: newId,
      });
    }
    // An entry with a write-up also has a page of its own: forward its old address too.
    const hasBodyPage = Array.isArray(entry.body) && entry.body.some((b) => typeof b === "string" && b.trim());
    if (renamed && col.bodyPagePath && hasBodyPage) {
      const more = await applyRename({
        skipFile: col.file,
        prefix: col.bodyPagePath,
        redirect: true,
        from: original,
        to: newId,
      });
      updated = [...new Set([...updated, ...more])];
    }
    return json({ ok: true, updated });
  } catch (e) {
    return handle(e);
  }
}

export async function POST(req: Request, { params }: Params) {
  const col = getCollection((await params).file);
  if (!col || col.mode !== "list") return json({ error: "unsupported" }, 400);
  const body = await req.json().catch(() => ({}));
  const idField = col.idField ?? "slug";
  const title = String((body as { title?: string }).title || "New entry").slice(0, 120);

  try {
    const { data } = await readCollection<Record<string, unknown>[]>(col.file);
    const arr = Array.isArray(data) ? data.slice() : [];

    // server owns the unique slug
    // An address-style id (the Redirects list) starts with a slash.
    const lead = col.fields.find((f) => f.key === idField)?.format === "path" ? "/" : "";
    const base = `${lead}${slugify(title) || "entry"}`;
    let slug = base;
    let n = 1;
    while (arr.some((e) => e?.[idField] === slug)) slug = `${base}-${++n}`;

    const entry: Record<string, unknown> = {};
    for (const f of col.fields) entry[f.key] = defaultValue(f);
    entry[idField] = slug;
    if (col.titleField) entry[col.titleField] = title;

    arr.push(entry);
    const v = col.validate(arr);
    if (!v.ok) return json({ errors: v.errors }, 422);
    await writeCollection(col.file, arr, null, `CMS: create ${col.label}/${slug}`);
    return json({ ok: true, slug });
  } catch (e) {
    return handle(e);
  }
}

/** Move one entry of a list up, down or to the top. Pages show entries in list order. */
export async function PATCH(req: Request, { params }: Params) {
  const col = getCollection((await params).file);
  if (!col || col.mode !== "list") return json({ error: "unsupported" }, 400);
  const body = (await req.json().catch(() => null)) as { slug?: unknown; move?: unknown } | null;
  const slug = typeof body?.slug === "string" ? body.slug : "";
  const move = body?.move;
  if (!slug || (move !== "up" && move !== "down" && move !== "top")) return json({ error: "invalid_move" }, 400);
  const idField = col.idField ?? "slug";

  try {
    const { data } = await readCollection<Record<string, unknown>[]>(col.file);
    const arr = Array.isArray(data) ? data.slice() : [];
    const from = arr.findIndex((e) => e?.[idField] === slug);
    if (from < 0) return json({ error: "unknown_entry" }, 404);
    const to = move === "top" ? 0 : move === "up" ? from - 1 : from + 1;
    // Already first or last: nothing to write.
    if (to < 0 || to >= arr.length || to === from) return json({ ok: true });

    const [entry] = arr.splice(from, 1);
    arr.splice(to, 0, entry);
    const v = col.validate(arr);
    if (!v.ok) return json({ errors: v.errors }, 422);
    await writeCollection(col.file, arr, null, `CMS: reorder ${col.label}/${slug}`);
    return json({ ok: true });
  } catch (e) {
    return handle(e);
  }
}

export async function DELETE(req: Request, { params }: Params) {
  const col = getCollection((await params).file);
  if (!col || col.mode !== "list") return json({ error: "unsupported" }, 400);
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug) return json({ error: "missing_slug" }, 400);
  const idField = col.idField ?? "slug";

  try {
    const { data } = await readCollection<Record<string, unknown>[]>(col.file);
    const arr = (Array.isArray(data) ? data : []).filter((e) => e?.[idField] !== slug);
    const v = col.validate(arr);
    if (!v.ok) return json({ errors: v.errors }, 422);
    await writeCollection(col.file, arr, null, `CMS: delete ${col.label}/${slug}`);
    return json({ ok: true });
  } catch (e) {
    return handle(e);
  }
}
