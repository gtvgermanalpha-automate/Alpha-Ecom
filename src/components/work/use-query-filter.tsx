"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { flushSync } from "react-dom";

export const ALL = "All";

function QueryWatcher({ param, onValue }: { param: string; onValue: (value: string | null) => void }) {
  const value = useSearchParams().get(param);
  React.useLayoutEffect(() => onValue(value), [value, onValue]);
  return null;
}

/**
 * A list filter that lives in the address (?service=SEO), so a filtered list can be linked to.
 * `watcher` has to be rendered: it reads the address in its own Suspense boundary, which keeps
 * the full list in the page the server sends. An unknown value shows everything.
 */
export function useQueryFilter(param: string, values: string[]) {
  const [active, setActive] = React.useState(ALL);
  const list = React.useRef<HTMLDivElement>(null);
  const run = React.useRef(0);

  const read = React.useCallback(
    (value: string | null) => setActive(values.find((v) => v.toLowerCase() === value?.toLowerCase()) ?? ALL),
    [values]
  );

  const choose = (value: string) => {
    if (value === active) return;
    const apply = () => {
      flushSync(() => setActive(value));
      const url = new URL(window.location.href);
      if (value === ALL) url.searchParams.delete(param);
      else url.searchParams.set(param, value);
      url.hash = "";
      window.history.replaceState(null, "", url);
    };
    const el = list.current;
    if (
      !el ||
      typeof document.startViewTransition !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }
    // Items carry a transition name only while the filter runs (see work.css), so page changes stay plain.
    const id = ++run.current;
    el.dataset.filtering = "";
    document.documentElement.dataset.vt = "list"; // the page itself stays put (see cut.css)
    const transition = document.startViewTransition(apply);
    transition.ready.catch(() => {}); // skipped when another filter is picked straight away
    transition.finished.finally(() => {
      if (run.current !== id) return;
      delete el.dataset.filtering;
      delete document.documentElement.dataset.vt;
    });
  };

  const watcher = (
    <React.Suspense fallback={null}>
      <QueryWatcher param={param} onValue={read} />
    </React.Suspense>
  );

  return { active, choose, list, watcher };
}
