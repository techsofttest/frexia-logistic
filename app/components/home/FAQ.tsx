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
    <section className="bg-white text-frexia-dark w-full py-20 px-16 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        {/* Left: header */}
        <div className="w-full md:w-5/12 md:sticky md:top-32">
          <span className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-3 block">Got Questions?</span>
          <h2 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-6 text-slate-800">
            Frequently Asked <span className="text-slate-700">Questions</span>
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Find answers to the most common questions about our freight and logistics services. Can't find what you're looking for? Reach out directly.
          </p>
          <a
            href="mailto:info@frexia.live"
            className="inline-flex items-center gap-2 bg-frexia-blue text-white px-7 py-3.5 rounded-md font-semibold text-sm hover:bg-frexia-blue-hover transition-colors duration-300"
          >
            Ask a Question
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Right: accordion */}
        <div className="w-full md:w-7/12 flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === idx
                  ? "border-frexia-blue shadow-md"
                  : "border-gray-100 hover:border-gray-200 hover:shadow-sm"
              }`}
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                aria-expanded={openIndex === idx}
                id={`faq-btn-${idx}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      openIndex === idx ? "border-frexia-blue bg-frexia-blue" : "border-gray-300"
                    }`}
                  >
                    {openIndex === idx && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    )}
                  </div>
                  <span className={`font-heading font-semibold text-base leading-snug ${openIndex === idx ? "text-slate-900" : "text-slate-700"}`}>
                    {faq.question}
                  </span>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                  openIndex === idx ? "bg-frexia-blue text-white rotate-180" : "bg-frexia-blue-light text-frexia-blue"
                }`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6 pl-16 text-gray-800 text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
