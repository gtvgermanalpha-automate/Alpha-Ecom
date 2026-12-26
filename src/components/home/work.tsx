import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonLabels, projectHref, projectSelection, sectionCopy, serviceOf, type Project } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { CardArt } from "@/components/visuals/card-art";

const picture = (p: Project) => p.cardImage?.trim() || p.image?.trim() || "";

function Picture({ project, index, sizes }: { project: Project; index: number; sizes: string }) {
  const src = picture(project);
  return src ? (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
    />
  ) : (
    <CardArt variant={index} />
  );
}

/** Home page: the first case study of the CMS list large, the next three beside each other. */
export function Work() {
  const [lead, ...rest] = projectSelection(4);
  if (!lead) return null;
  return (
    <Section tone="white" id="case-studies">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          title={sectionCopy.caseStudies.title}
          description={sectionCopy.caseStudies.description}
          className="max-w-[38rem]"
        />
        <Button asChild variant="outline" size="lg" className="shrink-0 self-start sm:self-auto">
          <Link href="/portfolio">{buttonLabels.viewAllCaseStudies}</Link>
        </Button>
      </div>

      <Reveal className="mt-12 lg:mt-16">
        <Link href={projectHref(lead)} className="group grid gap-x-12 gap-y-7 rounded-3xl lg:grid-cols-12 lg:items-end">
          <div className="frame relative isolate block aspect-[4/3] overflow-hidden rounded-3xl bg-petrol-800 lg:col-span-8 lg:aspect-[16/10]">
            <Picture project={lead} index={0} sizes="(min-width: 1024px) 760px, 100vw" />
          </div>
          <div className="flex flex-col lg:col-span-4">
            <div className="font-medium text-accent-ink">{serviceOf(lead)}</div>
            <h3 className="display-2 is-compact mt-2 text-ink">{lead.title}</h3>
            <div className="mt-4 leading-relaxed text-ink-soft">
              <RichInline text={lead.excerpt} links={false} />
            </div>
            {lead.results.length ? (
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                {lead.results.slice(0, 2).map((r) => (
                  <div key={r.label}>
                    <div className="block text-4xl font-semibold tracking-[-0.045em] text-ink tabular-nums">{r.value}</div>
                    <div className="mt-1.5 block text-sm leading-snug text-ink-soft">{r.label}</div>
                  </div>
                ))}
              </div>
            ) : null}
            <div className="mt-8 inline-flex items-center gap-2 font-semibold text-ink underline decoration-line-strong underline-offset-[6px] transition-colors group-hover:decoration-accent-ink">
              Read the case study
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </div>
          </div>
        </Link>
      </Reveal>

      {rest.length ? (
        <ul className="mt-14 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {rest.map((p, i) => (
            <li key={p.slug} className="sm:last:odd:col-span-2 lg:last:odd:col-span-1">
              <Link href={projectHref(p)} className="group block rounded-2xl">
                <div className="frame relative isolate block aspect-[3/2] overflow-hidden rounded-2xl bg-petrol-800">
                  <Picture project={p} index={i + 1} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="mt-5 flex items-start justify-between gap-5">
                  <div className="min-w-0">
                    <div className="block text-sm font-medium text-accent-ink">{serviceOf(p)}</div>
                    <h3 className="mt-1 line-clamp-2 block text-xl font-semibold leading-tight tracking-tight text-ink decoration-line-strong underline-offset-4 group-hover:underline">{p.title}</h3>
                  </div>
                  {p.results[0] ? (
                    <div className="max-w-[9rem] shrink-0 text-right">
                      <div className="block text-2xl font-semibold leading-none tracking-[-0.04em] text-ink tabular-nums">
                        {p.results[0].value}
                      </div>
                      <div className="mt-1.5 line-clamp-2 block text-sm leading-snug text-ink-soft">{p.results[0].label}</div>
                    </div>
                  ) : null}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  );
}
