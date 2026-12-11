import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Process() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="process" className="py-20 sm:py-28 border-b border-navy-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="How It Works"
          title="A structured four-step path from audit to launch."
          subtitle="No guesswork or endless meetings. Every stage ends with tangible deliverables and clear sign-off."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`}
        >
          {siteConfig.processSteps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-lg border border-navy-border bg-navy-light/45 p-7 flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-3xl font-semibold text-gold">
                  {item.step}
                </span>
                <span className="h-px flex-1 ml-4 bg-navy-border" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-semibold text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm text-ivory-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
