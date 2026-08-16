import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 gradient-primary relative overflow-hidden">
      <div className="absolute top-1/3 -left-20 w-72 h-72 bg-lavender-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto reveal">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/70 text-primary-600 text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-800 text-balance">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
            Everything you need to know about our products and care.
          </p>
        </div>

        {/* Accordion */}
        <div className="mt-12 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="reveal bg-white rounded-2xl border border-primary-100/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-neutral-800">{faq.question}</span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen ? 'bg-primary-400 text-white rotate-180' : 'bg-primary-50 text-primary-500'
                    }`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-neutral-500 leading-relaxed">
                      {faq.answer}
                    </p>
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
