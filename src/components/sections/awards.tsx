import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Icon } from "@/lib/icons";
import { awards } from "@/lib/content";

/** Partnerships and ratings as one quiet row. Edited under "Awards" in the CMS. */
export function Awards() {
  if (!awards.length) return null;
  return (
    <section aria-label="Partnerships and recognition" className="bg-background">
      <Container>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a) => (
            <li key={a.slug ?? a.title} className="flex items-center gap-4 bg-surface px-6 py-6">
              {a.logo ? (
                <Image src={a.logo} alt="" width={96} height={96} className="size-9 shrink-0 object-contain" />
              ) : (
                <Icon name={a.icon} className="size-8 shrink-0 text-accent-ink" strokeWidth={1.6} aria-hidden />
              )}
              <span>
                <span className="block font-semibold tracking-tight text-ink">{a.title}</span>
                <span className="mt-0.5 block text-sm text-ink-soft">{a.subtitle}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
