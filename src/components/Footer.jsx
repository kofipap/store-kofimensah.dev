import { siteConfig } from '../config/siteConfig';

const SOCIAL_ICONS = {
  linkedin: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  x: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4l16 16M20 4L4 20" />
    </svg>
  ),
  github: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"
      />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="bg-navy py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-10 border-b border-navy-border">
          <div>
            <a href="#top" className="font-serif text-2xl font-semibold text-ivory">
              {siteConfig.brand.name}
            </a>
            <p className="mt-2 text-sm text-ivory-muted max-w-sm">
              Websites, AI agents, and n8n workflow automation for businesses built to last.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-ivory-muted hover:text-ivory transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm text-gold hover:text-gold-hover transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {siteConfig.socials.map((social) => {
              const isPlaceholder = !social.href || social.href.startsWith('[');
              return (
                <a
                  key={social.key}
                  href={isPlaceholder ? '#contact' : social.href}
                  target={isPlaceholder ? undefined : '_blank'}
                  rel={isPlaceholder ? undefined : 'noopener noreferrer'}
                  aria-label={social.name}
                  className="w-9 h-9 rounded border border-navy-border flex items-center justify-center text-ivory-muted hover:text-gold hover:border-gold/60 transition-colors"
                >
                  {SOCIAL_ICONS[social.key]}
                </a>
              );
            })}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-ivory-subtle">
          <p>
            &copy; {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.brand.location} &middot; {siteConfig.brand.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
