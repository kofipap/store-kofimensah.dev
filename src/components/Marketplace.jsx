import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

const marketplaces = [
  {
    name: 'Payhip',
    description: 'Discover practical digital products, business tools and ready-to-use solutions.',
    button: 'Shop on Payhip',
    url: 'https://payhip.com/KofiPapDigital',
    label: 'Digital Products',
  },
  {
    name: 'Codester',
    description: 'Explore software products, scripts and development resources.',
    button: 'Visit Codester',
    url: 'https://www.codester.com/?ref=kofipap',
    label: 'Software Marketplace',
  },
  {
    name: 'Gumroad',
    description: 'Get access to digital downloads, productivity tools and business solutions.',
    button: 'Shop on Gumroad',
    url: 'https://popesolo.gumroad.com/subscribe',
    label: 'Digital Downloads',
  },
];

export default function Marketplace() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="marketplace"
      className="py-20 sm:py-28 border-b border-navy-border/60"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        <SectionHeader
          eyebrow="Digital Storefront"
          title="Tools and solutions for your next big idea."
          subtitle="Explore our digital products and ready-to-use solutions across our online marketplaces."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-14 grid grid-cols-1 md:grid-cols-3 gap-6`}
        >
          {marketplaces.map((store) => (
            <article
              key={store.name}
              className="rounded-lg border border-navy-border bg-navy-light/65 p-7 flex flex-col hover:border-gold/50 transition-colors"
            >
              <p className="text-xs uppercase tracking-editorial text-gold">
                {store.label}
              </p>

              <h3 className="mt-4 text-3xl font-semibold text-ivory">
                {store.name}
              </h3>

              <p className="mt-4 text-sm text-ivory-muted leading-relaxed flex-grow">
                {store.description}
              </p>

              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded border border-gold/50 px-5 py-3 text-sm font-medium text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                {store.button}
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-gold/30 bg-navy-light/65 p-8 sm:p-12 text-center">
          <p className="text-xs uppercase tracking-editorial text-gold">
            Custom Projects
          </p>

          <h3 className="mt-4 text-3xl sm:text-4xl font-semibold text-ivory">
            Have a Project in Mind?
          </h3>

          <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-ivory-muted leading-relaxed">
            Need a professional website, an AI-powered solution or
            business automation tailored to your organisation?
            Let's turn your idea into a working solution.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded bg-gold px-7 py-3.5 text-sm font-semibold text-navy hover:bg-gold-hover transition-colors"
          >
            Discuss Your Project
            <span aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}