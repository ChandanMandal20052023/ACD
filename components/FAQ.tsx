"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqCategories, faqs } from "@/lib/site-data";
import type { FAQCategory } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>(faqCategories[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const activeFaqs = faqs[activeCategory] ?? [];

  return (
    <section id="faqs" className="py-16 sm:py-20">
      <div className="page-section">
        <SectionHeading title="Frequently Asked" highlight="Questions" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
          <div className="flex flex-row gap-2 overflow-x-auto lg:flex-col pb-2 lg:pb-0" role="tablist" aria-label="FAQ Categories">
            {faqCategories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setOpenIndex(0);
                }}
                className={`whitespace-nowrap rounded-md border px-4 py-3 text-left text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "border-brand-600 bg-brand-600 text-white shadow-soft"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {activeFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const headingId = `faq-heading-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <div key={faq.question} className="surface-card overflow-hidden transition-all">
                  <h3>
                    <button
                      id={headingId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-inset"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="text-sm font-semibold text-ink">{faq.question}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-brand-600 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headingId}
                      className="px-6 pb-5 text-sm leading-relaxed text-slate-500 animate-fadeIn"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button href="#lead-form">
            Enquire Now
          </Button>
        </div>
      </div>
    </section>
  );
}
