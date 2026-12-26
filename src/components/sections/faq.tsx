import { faqs as siteFaqs, sectionCopy } from "@/lib/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/components/shared/section";
import { Voices } from "@/components/type/voices";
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
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h2 className="display-2" data-m="lines">
            <Voices text={title} />
          </h2>
          {description ? (
            <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-ink-soft">
              <RichInline text={description} />
            </p>
          ) : null}
        </div>
        <Accordion type="single" collapsible className="border-t border-line-strong lg:col-span-7">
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
