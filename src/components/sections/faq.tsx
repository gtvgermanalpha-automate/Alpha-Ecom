import { faqs as siteFaqs, sectionCopy } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RichInline } from "@/components/shared/rich-text";
import { plainInline } from "@/lib/inline-text";

type Item = { question: string; answer: string };

/** Questions and answers: the heading stays in view on the left while the answers scroll by. */
export function FAQ({
  title = sectionCopy.faq.title,
  description = sectionCopy.faq.description,
  items = siteFaqs,
  tone = "white",
  structuredData = false,
}: {
  title?: string;
  description?: string;
  items?: Item[];
  tone?: "white" | "luster" | "mist";
  /** Adds the FAQPage data for search engines. Each set of questions carries it on one page only. */
  structuredData?: boolean;
}) {
  if (!items.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainInline(f.answer) },
    })),
  };
  return (
    <Section tone={tone} id="faq">
      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <SectionHeading
          title={title}
          description={description}
          className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
        />
        <Accordion type="single" collapsible className="border-t border-line-strong lg:col-span-8">
          {items.map((faq, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                <RichInline text={faq.answer} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
