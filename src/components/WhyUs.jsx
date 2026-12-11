import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function WhyUs() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="why-us" className="py-20 sm:py-28 border-b border-navy-border/60 bg-navy-light/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Why Kofipap Digital"
              title="Built for owners who value reliability over hype."
              subtitle="A great website loses value if leads sit unanswered. Automation fails if the storefront lacks credibility. We engineer both to work together."
            />
          </div>

          <div
            ref={ref}
            className={`reveal ${isVisible ? 'is-visible' : ''} lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6`}
          >
            {siteConfig.differentiators.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-lg border border-navy-border bg-navy/85 p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-editorial text-ivory-subtle">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-ivory leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-ivory-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
