"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

/** Pick a need, carry it to the contact form. */
export function BriefStarter({ options, email }: { options: string[]; email: string }) {
  const [need, setNeed] = React.useState<string | null>(null);
  return (
    <div className="panel p-6 sm:p-8">
      <fieldset>
        <legend className="t-h4">I need help with</legend>
        <div className="mt-5 flex flex-wrap gap-2">
          {options.map((o) => (
            <label key={o} className={cn("flex min-h-11 cursor-pointer items-center rounded-md px-4 text-[0.9375rem] font-[500] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt", need === o ? "bg-ink text-white" : "bg-mist hover:bg-volt-soft")}>
              <input type="radio" name="need" className="sr-only" checked={need === o} onChange={() => setNeed(o)} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6">
        <ButtonLink href={need ? `/contact?need=${encodeURIComponent(need)}` : "/contact"}>Discuss your project</ButtonLink>
        <a href={`mailto:${email}`} className="wire t-small">{email}</a>
      </div>
    </div>
  );
}
