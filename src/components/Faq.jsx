import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const { ref, isVisible } = useReveal();

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-20 sm:py-28 border-b border-navy-border/60 bg-navy-light/25">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Practical answers before we begin."
          subtitle="Everything you need to know about timelines, ownership, AI accuracy, and ongoing support."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-12 divide-y divide-navy-border border-y border-navy-border`}
        >
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-button-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div key={faq.question} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-6 text-ivory hover:text-gold transition-colors"
                  >
                    <span className="font-serif text-xl sm:text-2xl font-medium leading-snug">
                      {faq.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded border border-navy-border flex items-center justify-center shrink-0 text-gold transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-gold/60' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
                        <path strokeLinecap="round" d="M8 3v10M3 8h10" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-10 text-sm sm:text-base text-ivory-muted leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
