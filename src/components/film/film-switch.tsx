"use client";

import * as React from "react";

import { films } from "@/components/film/store";

/** One quiet switch for every film on the site. It shows only while a film is in view. */
export function FilmSwitch() {
  const state = React.useSyncExternalStore(films.subscribe, films.state, () => "");
  return (
    <button
      type="button"
      onClick={films.toggle}
      aria-label={state === "off" ? "Play background films" : "Pause background films"}
      className="film-switch"
      data-state={state}
      hidden={!state}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="currentColor">
        {state === "off" ? <path d="M5 3 17 10 5 17Z" /> : <path d="M8.2 3h-2.6L3.6 17h2.6ZM15.4 3h-2.6l-2 14h2.6Z" />}
      </svg>
    </button>
  );
}
