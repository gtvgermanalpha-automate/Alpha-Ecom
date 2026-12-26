import { faqs, sectionCopy } from "@/lib/content";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { RichInline } from "@/components/shared/rich-text";
import { plainInline } from "@/lib/inline-text";

export function FAQ() {
  // FAQ structured data, mirroring the service pages' own FAQ schema.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainInline(f.answer) },
    })),
  };
  return (
    <Section tone="white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <SectionHeading
        eyebrow={sectionCopy.faq.eyebrow}
        title={sectionCopy.faq.title}
        description={sectionCopy.faq.description}
        className="mb-12"
      />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-surface px-6"
        >
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                <RichInline text={faq.answer} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
