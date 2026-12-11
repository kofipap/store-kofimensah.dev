import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

const SERVICE_ICONS = {
  websites: (
    <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" />
    </svg>
  ),
  'ai-agents': (
    <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 3v3m0 12v3M4.93 7.93l2.12 2.12m9.9 3.9l2.12 2.12M3 12h3m12 0h3M4.93 16.07l2.12-2.12m9.9-3.9l2.12-2.12" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  ),
  'n8n-automation': (
    <svg className="w-6 h-6 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="6" cy="7" r="2.5" />
      <circle cx="18" cy="7" r="2.5" />
      <circle cx="12" cy="17.5" r="2.5" />
      <path d="M8.5 7h7M7.2 9.2l3.6 6.1M16.8 9.2l-3.6 6.1" strokeLinecap="round" />
    </svg>
  ),
};

export default function Services() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="services" className="py-20 sm:py-28 border-b border-navy-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="What We Build"
          title="Three focused capabilities designed to grow your business."
          subtitle="Whether you need a sharper first impression or systems that run without manual follow-up, every engagement is built for measurable business value."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8`}
        >
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              className="group rounded-lg border border-navy-border bg-navy-light/65 p-7 sm:p-8 flex flex-col justify-between hover:border-gold/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded border border-navy-border bg-navy flex items-center justify-center group-hover:border-gold/40 transition-colors">
                    {SERVICE_ICONS[service.id]}
                  </div>
                  <span className="font-serif text-xl text-gold/75">{service.number}</span>
                </div>

                <h3 className="text-2xl font-semibold text-ivory leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-ivory-muted leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <ul className="mt-7 pt-6 border-t border-navy-border space-y-2.5 text-sm text-ivory/90">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-gold mt-0.5 shrink-0" aria-hidden="true">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
