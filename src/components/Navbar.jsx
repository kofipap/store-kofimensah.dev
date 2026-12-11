import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur-md border-b border-navy-border/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex items-center gap-3 text-ivory hover:text-gold transition-colors shrink-0"
        >
          <span
            className="w-8 h-8 rounded border border-gold/50 flex items-center justify-center text-gold font-serif text-lg font-semibold"
            aria-hidden="true"
          >
            K
          </span>
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight">
            {siteConfig.brand.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ivory-muted hover:text-ivory transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded text-sm font-semibold bg-gold text-navy hover:bg-gold-hover transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center p-2.5 rounded border border-navy-border text-ivory hover:border-gold/60 hover:text-gold transition-colors"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-navy-border bg-navy-light px-5 py-6 space-y-4"
        >
          <div className="flex flex-col space-y-3">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-base font-medium text-ivory-muted hover:text-ivory transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-navy-border">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center px-5 py-3 rounded text-sm font-semibold bg-gold text-navy hover:bg-gold-hover transition-colors"
            >
              Book a Free Consultation
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
