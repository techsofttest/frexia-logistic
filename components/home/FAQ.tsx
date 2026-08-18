"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What types of freight services does Frexia Logistic LLC offer?",
    answer:
      "Frexia offers a comprehensive range of logistics services including Air Freight, Sea Freight (FCL & LCL), Land Transport (road and rail), Customs Clearance & Brokerage, and Cross Trade Logistics. We provide end-to-end supply chain solutions tailored to your business needs.",
  },
  {
    question: "How can I track my shipment in real time?",
    answer:
      "All Frexia shipments are assigned a unique tracking ID (e.g., FX-XXXX). You can monitor live status, ETAs, and cargo condition through our online tracking portal at frexia.live/track — available 24/7 with instant notifications for any status changes.",
  },
  {
    question: "Do you handle customs clearance and documentation?",
    answer:
      "Yes. Our certified customs professionals manage the entire import/export clearance process, including documentation preparation, tariff classification, duty optimization, and compliance with international trade regulations across 150+ countries.",
  },
  {
    question: "Can Frexia handle dangerous goods and specialized cargo?",
    answer:
      "Absolutely. We are trained and certified to handle all IATA/IMDG categories of dangerous goods, temperature-sensitive pharmaceuticals, aerospace AOG parts, oversized project cargo, and high-value secured shipments — with full regulatory compliance.",
  },
  {
    question: "How do I get a freight quote from Frexia?",
    answer:
      "Getting a quote is simple. Fill out the quick quote form on our Contact page or call us directly at +971 55 10 82 212. A dedicated logistics specialist will respond within 2 business hours with a competitive, tailored pricing proposal.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="bg-white text-frexia-dark w-full py-20 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        {/* Centered Section Header */}
        {/* <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
          <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
            Got Questions?
          </span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-4 text-slate-800">
            Frequently Asked <span className="text-frexia-blue">Questions</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Everything you need to know about our global shipping, customs brokerage, and tracking services.
          </p>
        </div> */}

        {/* Minimal Centered Accordion */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border rounded-2xl transition-all duration-300 ${isOpen
                    ? "border-frexia-blue/40 bg-gray-50/50 shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between gap-6 p-6 text-left cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-btn-${idx}`}
                >
                  <span className={`font-heading font-bold text-lg md:text-xl leading-snug transition-colors ${isOpen ? "text-frexia-blue" : "text-slate-800"
                    }`}>
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                        ? "bg-frexia-blue text-white rotate-180"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                >
                  <div className="px-6 pb-6 pt-0 text-gray-600 text-base leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
