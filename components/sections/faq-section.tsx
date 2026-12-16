import Image from "next/image";
import { Button } from "@/components/ui/button";
import { RevealHeading } from "@/components/ui/reveal-heading";
import { faqs } from "@/data/faqs";
import { contactHref } from "@/lib/site";
import arrowIcon from "@/public/icons/faq/arrow.svg";
import { Tag } from "@/components/ui/tag";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/taut/accordion";

// Structured data so search engines and AI answers can read the questions directly.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/**
 * FAQ on the Taut accordion (Base UI): one answer open at a time, keyboard
 * accessible, and every answer stays in the server HTML (`hidden="until-found"`)
 * so search engines read it and find-in-page opens it.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="container-page grid scroll-mt-24 gap-12 py-14 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="flex flex-col items-start gap-8 lg:sticky lg:top-28 lg:self-start">
        <div className="section-header">
          <Tag as="p" muted>
            FAQ
          </Tag>
          <RevealHeading
            id="faq-heading"
            className="heading-h2 font-sans text-balance"
          >
            All your questions, answered{" "}
            <em className="accent-serif">clearly.</em>
          </RevealHeading>
          <p className="text-small text-muted max-w-xs">
            Practical answers on pricing, timelines, how we use AI and what
            happens after launch.
          </p>
        </div>
        <Button
          href={contactHref}
          iconRight={<Image src={arrowIcon} alt="" width={11} height={9} />}
        >
          Contact us
        </Button>
      </header>

      <Accordion>
        {faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="text-regular md:text-medium">
              {faq.question}
            </AccordionTrigger>
            <AccordionPanel>
              <p className="text-small text-muted max-w-2xl pr-10">
                {faq.answer}
              </p>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
