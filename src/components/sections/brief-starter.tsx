"use client";

import "@/styles/company.css";

import * as React from "react";

import { Tick } from "@/components/forms/tick";
import { Barcode } from "@/components/shared/parcel-label";
import { ButtonLink } from "@/components/ui/button";

/** Pick a need and it is written on a courier label, which carries it to the contact form. */
export function BriefStarter({ options, email }: { options: string[]; email: string }) {
  const [need, setNeed] = React.useState<string | null>(null);
  return (
    <div className="tear">
      <fieldset className="p-6 sm:p-8">
        <legend className="t-h3 float-left mb-5 w-full font-display">I need help with</legend>
        <div className="clear-both flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o} className="pick">
              <input type="radio" name="need" className="sr-only" checked={need === o} onChange={() => setNeed(o)} />
              <Tick />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-5 p-6 sm:p-8">
        <div className="min-w-[13rem] flex-1" aria-hidden>
          <p className="t-note text-body">{need ? "To Alpha Digital Solutions, contents" : "To Alpha Digital Solutions"}</p>
          <p key={need} className={need ? "swap font-display text-[1.1875rem] font-[500] leading-tight tracking-[-0.025em]" : "font-display text-[1.1875rem] font-[500] leading-tight tracking-[-0.025em]"}>{need ?? "Pick one, or just write"}</p>
          <Barcode done={need ? 1 : 0.16} className="mt-3 h-7 w-full max-w-56" />
        </div>
        <div className="max-sm:w-full">
          <ButtonLink href={need ? `/contact?need=${encodeURIComponent(need)}` : "/contact"} className="max-sm:w-full">Discuss your project</ButtonLink>
        </div>
        <a href={`mailto:${email}`} className="wire t-small w-fit sm:basis-full sm:max-w-fit">{email}</a>
      </div>
    </div>
  );
}
