"use client";

import "@/styles/company.css";

import * as React from "react";

const zones: Record<string, { city: string; zone: string }> = {
  USA: { city: "New York", zone: "America/New_York" },
  UK: { city: "London", zone: "Europe/London" },
  UAE: { city: "Dubai", zone: "Asia/Dubai" },
};

const parts = (now: Date, timeZone: string) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit", hourCycle: "h23", weekday: "short" }).formatToParts(now).map((x) => [x.type, x.value]));
  return { hour: Number(p.hour), minute: Number(p.minute), day: p.weekday };
};

/** Reads "9am–6pm, Monday to Friday" from the dashboard. Any other wording: no open or closed line. */
function isOpen(hours: string, now: Date) {
  const m = /^(\d{1,2})am\D+(\d{1,2})pm, Monday to Friday$/i.exec(hours.trim());
  if (!m) return null;
  const { hour, day } = parts(now, "Europe/London");
  return !["Sat", "Sun"].includes(day) && hour >= Number(m[1]) && hour < Number(m[2]) + 12;
}

/** The time now where our clients are, on clocks shaped like the round letter of the logo. */
export function OfficeClocks({ countries, hours, timezone }: { countries: string[]; hours: string; timezone: string }) {
  const [now, setNow] = React.useState<Date | null>(null);
  React.useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const open = now ? isOpen(hours, now) : null;

  return (
    <>
      <ul className="grid gap-x-[clamp(1.5rem,5vw,6rem)] gap-y-8 sm:grid-cols-3">
        {countries.map((c) => {
          const place = zones[c];
          const t = place && now ? parts(now, place.zone) : null;
          return (
            <li key={c} className="max-sm:grid max-sm:grid-cols-[7.5rem_1fr] max-sm:items-center max-sm:gap-6">
              {place ? (
                <div className="clock" aria-hidden>
                  <i style={{ rotate: `${t ? (t.hour % 12) * 30 + t.minute / 2 : 0}deg` }} />
                  <i style={{ rotate: `${t ? t.minute * 6 : 0}deg` }} />
                </div>
              ) : null}
              <div className="sm:mt-7">
                <h3 className="t-d2">{c}</h3>
                {place ? <p className="t-lead num mt-2 min-h-[1.55em] text-body-dark">{t ? `${t.hour % 12 || 12}:${String(t.minute).padStart(2, "0")} ${t.hour < 12 ? "am" : "pm"} in ${place.city}` : ""}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="t-lead mt-12 lg:mt-16">
        {open === null ? null : <span className="font-[560] text-silver">{open ? "It is office hours right now. " : "It is outside office hours right now. "}</span>}
        <span className="text-body-dark">{hours}, {timezone}.</span>
      </p>
    </>
  );
}
