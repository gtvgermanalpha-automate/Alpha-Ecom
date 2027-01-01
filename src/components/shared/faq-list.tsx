import "@/styles/company.css";

import { plainInline } from "@/lib/inline-text";
import { RichInline } from "@/components/shared/rich-text";

type Item = { question: string; answer: string };

/** Questions as native disclosures: they work without JavaScript and are found by "find in page". */
export function FaqList({ items, structured }: { items: Item[]; structured?: boolean }) {
  return (
    <div className="faq">
      {structured ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: items.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: plainInline(f.answer) },
              })),
            }).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      {items.map((item) => (
        <details key={item.question} className="ask" name="faq">
          <summary>
            <h3 className="t-h3">{item.question}</h3>
            <span className="cross" aria-hidden />
          </summary>
          <p className="t-body max-w-[62ch] pb-8 pr-16 text-body">
            <RichInline text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
