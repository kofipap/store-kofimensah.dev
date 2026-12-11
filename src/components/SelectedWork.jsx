import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

function ProjectVisualFallback({ variant }) {
  return (
    <div className="w-full h-full bg-navy flex items-center justify-center p-6" aria-hidden="true">
      {variant === 'support' && (
        <svg viewBox="0 0 320 190" className="w-full h-full" fill="none">
          <rect x="8" y="8" width="304" height="174" rx="6" stroke="#1E2C47" strokeWidth="1.25" fill="#0E1729" />
          <rect x="24" y="24" width="90" height="142" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="36" y="40" width="54" height="5" rx="2.5" fill="#C9A961" fillOpacity="0.8" />
          <rect x="36" y="56" width="64" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.35" />
          <rect x="36" y="70" width="52" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.25" />
          <rect x="36" y="84" width="60" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.25" />
          <rect x="128" y="24" width="168" height="72" rx="4" fill="#0B1220" stroke="#C9A961" strokeOpacity="0.45" />
          <circle cx="146" cy="44" r="6" fill="#C9A961" fillOpacity="0.85" />
          <rect x="160" y="40" width="108" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.8" />
          <rect x="140" y="60" width="136" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.3" />
          <rect x="140" y="72" width="110" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.3" />
          <rect x="128" y="108" width="168" height="58" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="142" y="124" width="70" height="5" rx="2.5" fill="#C9A961" fillOpacity="0.65" />
          <rect x="142" y="138" width="128" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.28" />
        </svg>
      )}
      {variant === 'clinic' && (
        <svg viewBox="0 0 320 190" className="w-full h-full" fill="none">
          <rect x="8" y="8" width="304" height="174" rx="6" stroke="#1E2C47" strokeWidth="1.25" fill="#0E1729" />
          <rect x="24" y="24" width="132" height="142" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="38" y="42" width="84" height="6" rx="3" fill="#F5F1E8" fillOpacity="0.8" />
          <rect x="38" y="58" width="102" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.35" />
          <rect x="38" y="70" width="88" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.25" />
          <rect x="38" y="114" width="76" height="24" rx="4" fill="#C9A961" fillOpacity="0.85" />
          <rect x="170" y="24" width="126" height="142" rx="4" fill="#0B1220" stroke="#C9A961" strokeOpacity="0.45" />
          <rect x="184" y="40" width="60" height="5" rx="2.5" fill="#C9A961" />
          <rect x="184" y="58" width="28" height="22" rx="3" stroke="#1E2C47" />
          <rect x="219" y="58" width="28" height="22" rx="3" stroke="#C9A961" fill="#C9A961" fillOpacity="0.18" />
          <rect x="254" y="58" width="28" height="22" rx="3" stroke="#1E2C47" />
          <rect x="184" y="92" width="98" height="22" rx="3" stroke="#1E2C47" />
          <rect x="184" y="124" width="98" height="22" rx="3" stroke="#1E2C47" />
        </svg>
      )}
      {variant === 'realestate' && (
        <svg viewBox="0 0 320 190" className="w-full h-full" fill="none">
          <rect x="8" y="8" width="304" height="174" rx="6" stroke="#1E2C47" strokeWidth="1.25" fill="#0E1729" />
          <rect x="24" y="24" width="272" height="26" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="36" y="34" width="64" height="5" rx="2.5" fill="#C9A961" fillOpacity="0.85" />
          <rect x="220" y="32" width="64" height="10" rx="3" fill="#C9A961" fillOpacity="0.25" stroke="#C9A961" strokeOpacity="0.6" />
          <rect x="24" y="62" width="84" height="104" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="32" y="70" width="68" height="44" rx="3" fill="#16233B" />
          <rect x="32" y="124" width="54" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.7" />
          <rect x="32" y="136" width="40" height="4" rx="2" fill="#C9A961" fillOpacity="0.7" />
          <rect x="118" y="62" width="84" height="104" rx="4" fill="#0B1220" stroke="#C9A961" strokeOpacity="0.45" />
          <rect x="126" y="70" width="68" height="44" rx="3" fill="#16233B" />
          <rect x="126" y="124" width="56" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.8" />
          <rect x="126" y="136" width="42" height="4" rx="2" fill="#C9A961" fillOpacity="0.85" />
          <rect x="212" y="62" width="84" height="104" rx="4" fill="#0B1220" stroke="#1E2C47" />
          <rect x="220" y="70" width="68" height="44" rx="3" fill="#16233B" />
          <rect x="220" y="124" width="50" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.7" />
          <rect x="220" y="136" width="38" height="4" rx="2" fill="#C9A961" fillOpacity="0.7" />
        </svg>
      )}
    </div>
  );
}

export default function SelectedWork() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-navy-border/60">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Systems built for real operational leverage."
          subtitle="Representative solution architectures across support, healthcare scheduling, and lead-driven real estate."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7`}
        >
          {siteConfig.projects.map((project) => {
            const hasLiveUrl =
              project.liveUrl &&
              !project.liveUrl.startsWith('[') &&
              (project.liveUrl.startsWith('http') || project.liveUrl.startsWith('/'));

            return (
              <article
                key={project.id}
                className="group rounded-lg border border-navy-border bg-navy-light/65 overflow-hidden flex flex-col justify-between hover:border-gold/50 transition-colors"
              >
                <div>
                  {/* Image or architectural SVG preview */}
                  <div className="aspect-[16/10] w-full border-b border-navy-border overflow-hidden bg-navy">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <ProjectVisualFallback variant={project.previewVariant} />
                    )}
                  </div>

                  <div className="p-7">
                    <p className="text-xs font-medium uppercase tracking-editorial text-gold">
                      {project.category}
                    </p>
                    <h3 className="mt-2.5 text-2xl font-semibold text-ivory leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-ivory-muted leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-1 rounded border border-navy-border bg-navy text-ivory-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 py-4 border-t border-navy-border bg-navy/40 flex items-center justify-between">
                  {hasLiveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-hover transition-colors"
                    >
                      <span>View Project</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-hover transition-colors"
                    >
                      <span>Request Live Walkthrough</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                  <span className="text-[11px] uppercase tracking-wider text-ivory-subtle">
                    {hasLiveUrl ? 'Live' : 'Demo on call'}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
