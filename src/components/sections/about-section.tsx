import Image from "next/image";
import { Check } from "lucide-react";

import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { Section } from "@/components/shared/section";
import { Reveal } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";

/** Our Story: who we are and since when, told in the dashboard's own paragraphs. */
export function AboutSection() {
  const [opening, ...paragraphs] = aboutContent.paragraphs.filter((p) => p.trim());
  const facts = [
    { value: String(siteConfig.foundedYear || ""), label: "Founded" },
    { value: aboutContent.statValue, label: aboutContent.statLabel },
  ].filter((f) => f.value?.trim() && f.label?.trim());

  return (
    <Section tone="white">
      {aboutContent.eyebrow ? <p className="eyebrow">{aboutContent.eyebrow}</p> : null}
      <h2 className="display-1 mt-4 max-w-[56rem] text-ink">{aboutContent.title}</h2>

      <div className="mt-12 grid gap-x-16 gap-y-12 lg:mt-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            {aboutContent.image ? (
              <div className="frame relative aspect-[3/2] overflow-hidden rounded-2xl bg-wash lg:aspect-[4/5]">
                <Image
                  src={aboutContent.image}
                  alt={aboutContent.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          {opening ? (
            <p className="max-w-[38rem] text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl sm:leading-snug">
              <RichInline text={opening} />
            </p>
          ) : null}
          {paragraphs.map((paragraph, i) => (
            <p key={i} className="mt-6 max-w-[38rem] text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-relaxed">
              <RichInline text={paragraph} />
            </p>
          ))}

          {facts.length ? (
            <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-8 border-t border-line pt-8">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-ink-soft first-letter:uppercase">{f.label}</dt>
                  <dd className="figure text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          {aboutContent.checklist.length ? (
            <ul className="mt-10 space-y-3.5">
              {aboutContent.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-3.5 text-lg leading-snug text-ink">
                  <Check className="mt-1 size-4 shrink-0 text-accent-ink" strokeWidth={3} aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
