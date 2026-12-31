"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs as defaultFaqs, type FAQItem } from "@/data/faqs";
import JsonLd from "@/components/seo/JsonLd";
import { generateFaqSchema } from "@/lib/seo/schema";

interface FAQSectionProps {
  items?: FAQItem[];
  heading?: string;
  subheading?: string;
  includeSchema?: boolean;
}

export default function FAQSection({
  items,
  heading = "Common questions.",
  subheading = "Everything you need to know about going solar with Krishnanuja Renewables.",
  includeSchema = true,
}: FAQSectionProps) {
  const activeFaqs = items && items.length > 0 ? items : defaultFaqs;
  const faqSchema = generateFaqSchema(activeFaqs);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-28 relative bg-background border-t border-border/50"
    >
      {includeSchema && <JsonLd id="faq-schema" data={faqSchema} />}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2
            id="faq-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight"
          >
            {heading}
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            {subheading}
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-0">
          {activeFaqs.map((faq, i) => (
            <AccordionItem
              key={faq.question}
              value={`item-${i}`}
              className="border-b border-border/50"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary py-6 text-lg sm:text-xl hover:no-underline transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base sm:text-lg font-medium">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
