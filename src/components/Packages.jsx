import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Packages({ onSelectPackage }) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="packages" className="py-20 sm:py-28 border-b border-navy-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Packages"
          title="Clear scopes tailored to your stage of growth."
          subtitle="Transparent starting points with fixed deliverables. Final investment is confirmed in writing after our discovery call."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch`}
        >
          {siteConfig.packages.map((pkg) => (
            <article
              key={pkg.name}
              className={`rounded-lg border p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                pkg.featured
                  ? 'border-gold/70 bg-navy-light shadow-xl relative'
                  : 'border-navy-border bg-navy-light/55 hover:border-gold/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-semibold text-ivory">{pkg.name}</h3>
                  {pkg.featured && (
                    <span className="text-[11px] font-medium uppercase tracking-editorial px-2.5 py-1 rounded border border-gold/50 text-gold bg-gold/10">
                      Complete System
                    </span>
                  )}
                </div>

                <div className="mt-5 pb-5 border-b border-navy-border">
                  <p className="font-serif text-3xl sm:text-4xl font-semibold text-ivory">
                    {pkg.price}
                  </p>
                  <p className="mt-1.5 text-xs text-ivory-subtle">{pkg.billingNote}</p>
                </div>

                <p className="mt-5 text-sm text-ivory-muted leading-relaxed">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-ivory/90">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 text-gold mt-0.5 shrink-0"
                        viewBox="0 0 20 20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5l3.5 3.5 7.5-8" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-navy-border">
                <a
                  href="#contact"
                  onClick={() => onSelectPackage && onSelectPackage(pkg.name)}
                  className={`w-full inline-flex items-center justify-center px-5 py-3 rounded text-sm font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-gold text-navy hover:bg-gold-hover'
                      : 'border border-navy-border text-ivory hover:border-gold/60 hover:text-gold'
                  }`}
                >
                  {pkg.ctaLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
