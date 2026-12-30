import * as React from "react";
import Image from "next/image";

import { sectionCopy } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { splitVoices } from "@/components/type/voices";
import { RichInline } from "@/components/shared/rich-text";
import { Container } from "@/components/shared/container";
import { PartnerMarquee } from "@/components/sections/partner-marquee";

const STILLS = [FILMS.photographer.poster, "/videos/film/opening-websites.jpg", FILMS.analytics.poster];

/**
 * What the company does, as one very large sentence that darkens as it is read. A picture is
 * set into the line after each of its first three parts, like a word.
 */
export function Manifesto() {
  const { title, description } = sectionCopy.services;
  const [first, second] = splitVoices(title);
  const parts = first.split(/(?<=,)\s+/);
  return (
    <section className="manifesto">
      <Container size="wide">
        <h2 className="manifesto-text" data-m="ink">
          {parts.map((part, i) => (
            <React.Fragment key={i}>
              {part}{" "}
              {STILLS[i] && parts.length > 1 ? (
                <span className="sliver" aria-hidden>
                  <Image src={STILLS[i]} alt="" fill sizes="22vw" />
                </span>
              ) : null}{" "}
            </React.Fragment>
          ))}
          {second ? <span className="voice-serif">{second}</span> : null}
        </h2>
        <p className="lead ml-auto mt-[var(--gap-l)] max-w-[30rem] text-ink-soft lg:mr-[8.333%]" data-m="rise">
          <RichInline text={description} />
        </p>
      </Container>
      <PartnerMarquee />
    </section>
  );
}
