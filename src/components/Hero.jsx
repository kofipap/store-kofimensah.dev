export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-navy-border/70"
    >
      {/* Subtle radial atmosphere */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[34rem] h-[34rem] rounded-full bg-gold/[0.04] blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-sans font-medium uppercase tracking-editorial text-gold mb-5">
              Websites &amp; AI Automation Studio
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold text-ivory leading-[1.06]">
              Websites that win clients.
              <span className="block text-gold/95 mt-1">
                Automation that saves time.
              </span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory-muted max-w-xl leading-relaxed">
              We build high-trust business websites, AI agents, and n8n workflows that capture leads, answer customers, and keep operations moving.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded text-sm font-semibold bg-gold text-navy hover:bg-gold-hover transition-colors"
              >
                Book a Free Consultation
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded text-sm font-medium border border-navy-border text-ivory hover:border-gold/60 hover:text-gold transition-colors"
              >
                View Our Work
              </a>
            </div>
          </div>

          {/* Abstract architectural SVG visual */}
          <div className="lg:col-span-5" aria-hidden="true">
            <div className="relative rounded-lg border border-navy-border bg-navy-light/70 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-navy-border pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gold/80" />
                  <span className="w-2 h-2 rounded-full bg-ivory/25" />
                  <span className="w-2 h-2 rounded-full bg-ivory/25" />
                </div>
                <span className="text-[11px] uppercase tracking-editorial text-ivory-subtle">
                  System Architecture
                </span>
              </div>

              <svg
                viewBox="0 0 380 280"
                className="w-full h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Architectural grid */}
                <defs>
                  <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" stroke="#1E2C47" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="380" height="280" rx="6" fill="url(#hero-grid)" opacity="0.65" />

                {/* Connection curves */}
                <path
                  d="M 105 74 C 155 74, 155 140, 195 140"
                  stroke="#C9A961"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <path
                  d="M 105 206 C 155 206, 155 140, 195 140"
                  stroke="#F5F1E8"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                />
                <path
                  d="M 235 140 L 285 90"
                  stroke="#C9A961"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                <path
                  d="M 235 140 L 285 190"
                  stroke="#F5F1E8"
                  strokeOpacity="0.32"
                  strokeWidth="1.25"
                />

                {/* Left input cards */}
                <rect x="20" y="48" width="88" height="52" rx="5" fill="#0B1220" stroke="#1E2C47" strokeWidth="1.25" />
                <rect x="32" y="63" width="44" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.75" />
                <rect x="32" y="75" width="60" height="4" rx="2" fill="#C9A961" fillOpacity="0.6" />

                <rect x="20" y="180" width="88" height="52" rx="5" fill="#0B1220" stroke="#1E2C47" strokeWidth="1.25" />
                <rect x="32" y="195" width="52" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.6" />
                <rect x="32" y="207" width="38" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.25" />

                {/* Center AI / n8n orchestration hub */}
                <circle cx="215" cy="140" r="34" fill="#0B1220" stroke="#C9A961" strokeWidth="1.5" />
                <circle cx="215" cy="140" r="24" stroke="#C9A961" strokeOpacity="0.3" strokeDasharray="3 3" />
                <circle cx="215" cy="140" r="6" fill="#C9A961" />

                {/* Right outcome nodes */}
                <rect x="285" y="62" width="76" height="56" rx="5" fill="#0B1220" stroke="#C9A961" strokeOpacity="0.55" strokeWidth="1.25" />
                <circle cx="301" cy="82" r="4" fill="#C9A961" />
                <rect x="311" y="79" width="36" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.8" />
                <rect x="297" y="96" width="50" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.3" />

                <rect x="285" y="162" width="76" height="56" rx="5" fill="#0B1220" stroke="#1E2C47" strokeWidth="1.25" />
                <circle cx="301" cy="182" r="4" fill="#F5F1E8" fillOpacity="0.5" />
                <rect x="311" y="179" width="34" height="5" rx="2.5" fill="#F5F1E8" fillOpacity="0.65" />
                <rect x="297" y="196" width="46" height="4" rx="2" fill="#F5F1E8" fillOpacity="0.25" />
              </svg>

              <div className="mt-5 pt-4 border-t border-navy-border flex items-center justify-between text-xs text-ivory-muted">
                <span>Web Presence</span>
                <span className="text-gold" aria-hidden="true">→</span>
                <span>AI Qualification</span>
                <span className="text-gold" aria-hidden="true">→</span>
                <span>n8n Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
