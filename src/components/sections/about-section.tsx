import Image from "next/image";

import { aboutContent } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/**
 * Our Story, in the dashboard's own paragraphs: the first one said out loud across the page, the
 * others told beside the photograph, and the two figures as large as the page allows.
 */
export function AboutSection() {
  const [opening, ...paragraphs] = aboutContent.paragraphs.filter((p) => p.trim());
  const checklist = aboutContent.checklist.filter((item) => item.trim());
  const facts = [
    { value: String(siteConfig.foundedYear || ""), label: "Founded" },
    { value: aboutContent.statValue, label: aboutContent.statLabel },
  ].filter((f) => f.value?.trim() && f.label?.trim());

  return (
    <section className="tale px-[var(--gut)]">
      {aboutContent.eyebrow ? <p className="text-lg text-ink-soft">{aboutContent.eyebrow}</p> : null}
      <h2 className="display-2 mt-4 max-w-[22ch]" data-m="lines">
        <Voices text={aboutContent.title} />
      </h2>
      {opening ? (
        <p className={opening.length > 130 ? "tale-say is-long" : "tale-say"} data-m="ink">
          <RichInline text={opening} />
        </p>
      ) : null}

      {paragraphs.length || checklist.length || aboutContent.image ? (
        <div className={aboutContent.image ? "tale-split" : "mt-[clamp(3rem,6vw,6rem)] lg:ml-[33%]"}>
          {aboutContent.image ? (
            <div className="tale-photo" data-m="cut">
              <div className="absolute inset-0">
                <Image src={aboutContent.image} alt={aboutContent.imageAlt ?? ""} fill sizes="(min-width: 64rem) 47vw, 100vw" className="object-cover" />
              </div>
            </div>
          ) : null}
          <div className="tale-words">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-7 max-w-[36rem] text-lg leading-relaxed text-ink-soft first:mt-0 lg:text-xl lg:leading-relaxed">
                <RichInline text={paragraph} />
              </p>
            ))}
            {checklist.length ? (
              <ul className="mt-14 max-w-[36rem]">
                {checklist.map((item, i) => (
                  <li key={i} className="display-3 border-t border-line-strong py-5 text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      ) : null}

      {facts.length ? (
        <dl className="tale-figures">
          {facts.map((f) => (
            // Label first for screen readers, figure first on screen.
            <div key={f.label}>
              <dt className="first-letter:uppercase">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}
