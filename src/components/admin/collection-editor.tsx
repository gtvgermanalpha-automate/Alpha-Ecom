"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpToLine, Check, Loader2, Pencil, Plus, Trash2, AlertCircle, Link2, RotateCcw } from "lucide-react";

import {
  createEntry,
  deleteEntry,
  getContent,
  moveEntry,
  saveEntry,
  saveObject,
  type CollectionMeta,
} from "@/components/admin/cms-client";
import { ObjectForm } from "@/components/admin/fields";
import { GuidePanel } from "@/components/admin/guide";
import { useCmsStatus } from "@/components/admin/admin-shell";
import { siteConfig } from "@/lib/site";

type Save = "idle" | "saving" | "saved" | "error";

/** Edits an object collection, or a single entry of a list collection (when `slug` is given). */
export function CollectionEditor({ id, slug }: { id: string; slug?: string }) {
  const router = useRouter();
  const { refresh } = useCmsStatus();
  const [notice, setNotice] = React.useState<string | null>(null);
  const [meta, setMeta] = React.useState<CollectionMeta | null>(null);
  const [value, setValue] = React.useState<Record<string, unknown>>({});
  const [save, setSave] = React.useState<Save>("idle");
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    getContent(id)
      .then((m) => {
        if (!active) return;
        setMeta(m);
        if (m.mode === "object") {
          setValue((m.data as Record<string, unknown>) ?? {});
        } else {
          const idField = m.idField ?? "slug";
          const entry = (m.data as Record<string, unknown>[]).find((e) => e?.[idField] === slug);
          setValue(entry ?? {});
        }
      })
      .catch((e) => setError(e.message));
    return () => {
      active = false;
    };
  }, [id, slug]);

  async function onSave() {
    if (!meta) return;
    setSave("saving");
    setError(null);
    setNotice(null);
    try {
      const idKey = meta.idField ?? "slug";
      const newId = String(value[idKey] ?? "").replace(/^-+|-+$/g, "");
      const renamed = meta.mode === "list" && !!slug && newId !== slug;
      if (meta.mode === "object") await saveObject(id, value, meta.sha);
      else {
        const res = await saveEntry(id, { ...value, [idKey]: newId }, meta.sha, slug);
        if (renamed) {
          // The entry now lives under its new slug: open it there.
          const others = (res.updated ?? []).length;
          setNotice(
            meta.pageRedirects
              ? `Slug changed. The page moves to ${meta.pagePath}${newId} when you publish, the old address will forward to it${others ? ", and links to it on the site were updated" : ""}.`
              : `Slug changed${others ? ", and links to it on the site were updated" : ""}.`
          );
          refresh();
          router.replace(`/admin/${id}/${encodeURIComponent(newId)}`);
          setSave("saved");
          return;
        }
      }
      // refresh sha so subsequent saves don't 409
      const fresh = await getContent(id);
      setMeta(fresh);
      setSave("saved");
      refresh();
      setTimeout(() => setSave("idle"), 2000);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
      setSave("error");
    }
  }

  if (error && !meta) return <Notice kind="error">{error}</Notice>;
  if (!meta) return <Loading />;

  const idField = meta.idField ?? "slug";
  const isList = meta.mode === "list";
  // A slug-style id gets its own box above the form; an address-style id (Redirects) stays in the form.
  const slugEditable = isList && meta.fields.find((f) => f.key === idField)?.format !== "path";

  return (
    <div className="mx-auto max-w-3xl">
      {isList ? (
        <Link href={`/admin/${id}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-aster-700">
          <ArrowLeft className="size-4" /> Back to {meta.label}
        </Link>
      ) : null}

      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">{meta.label}</h1>
          {isList ? <p className="text-sm text-muted-foreground">{slug}</p> : null}
        </div>
        <SaveButton state={save} onClick={onSave} />
      </div>

      {error ? <Notice kind="error" className="mb-4">{error}</Notice> : null}
      {notice ? <Notice kind="ok" className="mb-4">{notice}</Notice> : null}

      {meta.guide ? (
        <div className="mb-4">
          <GuidePanel guide={meta.guide} />
        </div>
      ) : null}

      {slugEditable ? (
        <SlugField
          value={String(value[idField] ?? "")}
          original={slug ?? ""}
          pagePath={meta.pagePath}
          pageRedirects={meta.pageRedirects}
          onChange={(v) => setValue({ ...value, [idField]: v })}
        />
      ) : null}

      <div className="rounded-2xl border border-border bg-white p-6 shadow-soft">
        <ObjectForm
          fields={meta.fields}
          value={value}
          onChange={setValue}
          hiddenKeys={slugEditable ? [idField] : []}
        />
      </div>

      <div className="mt-6 flex justify-end">
        <SaveButton state={save} onClick={onSave} />
      </div>
    </div>
  );
}

/** Lists the entries of a list collection with New / Edit / Delete. */
export function CollectionIndex({ id }: { id: string }) {
  const router = useRouter();
  const { refresh } = useCmsStatus();
  const [meta, setMeta] = React.useState<CollectionMeta | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);

  const load = React.useCallback(() => {
    getContent(id)
      .then(setMeta)
      .catch((e) => setError(e.message));
  }, [id]);

  React.useEffect(() => load(), [load]);

  async function onNew() {
    setBusy(true);
    try {
      const title = window.prompt(`New ${meta?.label ?? "entry"} — title?`)?.trim();
      if (!title) return;
      const { slug } = await createEntry(id, title);
      refresh();
      router.push(`/admin/${id}/${encodeURIComponent(slug)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Create failed");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(slug: string) {
    if (!window.confirm(`Delete "${slug}"? This can be discarded before publishing.`)) return;
    try {
      await deleteEntry(id, slug);
      refresh();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Delete failed");
    }
  }

  async function onMove(slug: string, move: "up" | "down" | "top" | number) {
    setBusy(true);
    setError(null);
    try {
      await moveEntry(id, slug, move);
      refresh();
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Move failed");
    } finally {
      setBusy(false);
    }
  }

  if (error && !meta) return <Notice kind="error">{error}</Notice>;
  if (!meta) return <Loading />;

  const idField = meta.idField ?? "slug";
  const titleField = meta.fields.find((f) => f.key !== idField)?.key ?? idField;
  const entries = (meta.data as Record<string, unknown>[]) ?? [];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">{meta.label}</h1>
          <p className="text-sm text-muted-foreground">
            {entries.length} entries.{" "}
            {meta.orderNote ??
              "The site shows them in this order. Set an entry's position with the number box or the arrows."}
          </p>
        </div>
        <button
          type="button"
          onClick={onNew}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent-fill px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-aster hover:text-navy disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />} New
        </button>
      </div>

      {meta.guide ? (
        <div className="mb-4">
          <GuidePanel guide={meta.guide} />
        </div>
      ) : null}

      {error ? <Notice kind="error" className="mb-4">{error}</Notice> : null}

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
        {entries.map((e, i) => {
          const slug = String(e[idField]);
          const moveCls =
            "grid size-9 place-items-center rounded-lg border border-border text-navy transition-colors hover:border-aster hover:text-aster-700 disabled:pointer-events-none disabled:opacity-35";
          return (
            <li key={slug} className="flex items-center justify-between gap-3 px-4 py-3">
              {/* The entry's place in the list: choosing another number moves it there. */}
              <select
                value={i}
                onChange={(ev) => onMove(slug, Number(ev.target.value))}
                disabled={busy || entries.length < 2}
                aria-label={`Position of ${String(e[titleField] ?? slug)}`}
                title="Position on the site: choose a number to move this entry there"
                className="h-9 w-14 shrink-0 cursor-pointer rounded-lg border border-border bg-white px-1.5 text-center text-sm font-semibold text-navy outline-none transition-colors hover:border-aster focus:border-aster focus:ring-2 focus:ring-aster/30 disabled:cursor-default disabled:opacity-60"
              >
                {entries.map((_, n) => (
                  <option key={n} value={n}>
                    {n + 1}
                  </option>
                ))}
              </select>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-navy">{String(e[titleField] ?? slug)}</p>
                <p className="truncate text-xs text-muted-foreground">{slug}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onMove(slug, "top")}
                  disabled={busy || i === 0}
                  className={moveCls}
                  aria-label="Move to the top"
                  title="Move to the top"
                >
                  <ArrowUpToLine className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onMove(slug, "up")}
                  disabled={busy || i === 0}
                  className={moveCls}
                  aria-label="Move up"
                  title="Move up"
                >
                  <ArrowUp className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onMove(slug, "down")}
                  disabled={busy || i === entries.length - 1}
                  className={moveCls}
                  aria-label="Move down"
                  title="Move down"
                >
                  <ArrowDown className="size-4" />
                </button>
                <Link
                  href={`/admin/${id}/${encodeURIComponent(slug)}`}
                  className="grid size-9 place-items-center rounded-lg border border-border text-navy transition-colors hover:border-aster hover:text-aster-700"
                  aria-label="Edit"
                >
                  <Pencil className="size-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(slug)}
                  className="grid size-9 place-items-center rounded-lg border border-border text-navy transition-colors hover:border-destructive hover:text-destructive"
                  aria-label="Delete"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SaveButton({ state, onClick }: { state: Save; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={state === "saving"}
      className="inline-flex items-center gap-2 rounded-full bg-accent-fill px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-aster hover:text-navy disabled:opacity-60"
    >
      {state === "saving" ? (
        <>
          <Loader2 className="size-4 animate-spin" /> Saving…
        </>
      ) : state === "saved" ? (
        <>
          <Check className="size-4" /> Saved
        </>
      ) : (
        "Save"
      )}
    </button>
  );
}

function Notice({
  kind = "error",
  children,
  className,
}: {
  kind?: "error" | "ok";
  children: React.ReactNode;
  className?: string;
}) {
  const tone = kind === "ok" ? "bg-habanero-50 text-navy" : "bg-destructive/10 text-destructive";
  return (
    <div className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${tone} ${className ?? ""}`}>
      {kind === "ok" ? (
        <Check className="mt-0.5 size-4 shrink-0 text-habanero-600" />
      ) : (
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
      )}
      <pre className="whitespace-pre-wrap font-sans">{children}</pre>
    </div>
  );
}

function Loading() {
  return (
    <div className="grid place-items-center py-20 text-muted-foreground">
      <Loader2 className="size-6 animate-spin" />
    </div>
  );
}

/** Lower-case letters, digits and single hyphens, as the slug is typed. */
const cleanSlug = (v: string) =>
  v
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+/, "")
    .slice(0, 80);

/** The entry's slug: its page address for services and articles, its id elsewhere. */
function SlugField({
  value,
  original,
  pagePath,
  pageRedirects,
  onChange,
}: {
  value: string;
  original: string;
  pagePath?: string;
  pageRedirects?: boolean;
  onChange: (v: string) => void;
}) {
  const changed = value.replace(/-+$/, "") !== original;
  const host = siteConfig.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="mb-4 rounded-2xl border border-border bg-white p-6 shadow-soft">
      <label htmlFor="entry-slug" className="flex items-center gap-2 text-sm font-semibold text-navy">
        <Link2 className="size-4 text-habanero-600" aria-hidden />
        {pagePath ? "Page address (slug)" : "Slug (this entry's id)"}
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          id="entry-slug"
          value={value}
          onChange={(e) => onChange(cleanSlug(e.target.value))}
          onBlur={() => onChange(value.replace(/-+$/, ""))}
          spellCheck={false}
          autoComplete="off"
          className="h-10 min-w-0 flex-1 rounded-lg border border-input bg-white px-3 font-mono text-sm text-navy outline-none focus:border-habanero-600 focus:ring-2 focus:ring-habanero-600/20"
        />
        {changed && original ? (
          <button
            type="button"
            onClick={() => onChange(original)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-muted-foreground hover:text-navy"
          >
            <RotateCcw className="size-3.5" aria-hidden /> Undo
          </button>
        ) : null}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        Lower-case letters, numbers and hyphens only.
        {pagePath ? (
          <>
            {" "}Address:{" "}
            <span className="break-all font-mono text-navy">
              {host}
              {pagePath}
              {value || "…"}
            </span>
          </>
        ) : null}
      </p>
      {changed && original ? (
        <p className="mt-3 rounded-lg bg-habanero-50 px-3 py-2 text-xs leading-relaxed text-navy">
          {pageRedirects
            ? `When you save, this page moves to the new address. The old address (${pagePath}${original}) will forward to it, and links to it elsewhere on the site are updated.`
            : pagePath
              ? "When you save, links to this entry elsewhere on the site are updated."
              : "This id is only used inside the dashboard; changing it does not change the site."}
        </p>
      ) : null}
    </div>
  );
}
