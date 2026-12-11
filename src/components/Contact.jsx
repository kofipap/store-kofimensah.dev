import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

const PROJECT_TYPES = [
  'Professional Website (Starter)',
  'Website + AI & n8n Automation (Business)',
  'AI Agent / Chatbot',
  'n8n Workflow Automation',
  'Custom Scope',
];

const PACKAGE_MAP = {
  Starter: 'Professional Website (Starter)',
  Business: 'Website + AI & n8n Automation (Business)',
  Custom: 'Custom Scope',
};

export default function Contact({ selectedPackage }) {
  const { ref, isVisible } = useReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[1],
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useEffect(() => {
    if (selectedPackage && PACKAGE_MAP[selectedPackage]) {
      setFormData((prev) => ({
        ...prev,
        projectType: PACKAGE_MAP[selectedPackage],
      }));
    }
  }, [selectedPackage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const composeWhatsAppText = () => {
    const lines = [
      'Hello Kofipap Digital,',
      formData.name ? `Name: ${formData.name}` : null,
      formData.email ? `Email: ${formData.email}` : null,
      `Project Type: ${formData.projectType}`,
      formData.message ? `Details: ${formData.message}` : 'I would like to book a free consultation.',
    ].filter(Boolean);
    return lines.join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formId = siteConfig.formspree.formId;
    const isConfigured = formId && !formId.startsWith('[');

    if (!isConfigured) {
      setStatus({
        type: 'fallback',
        message:
          'Form endpoint is not configured yet. Click "Continue on WhatsApp" below to send your details immediately, or email us directly.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: 'Sending your inquiry...' });

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message:
            'Thank you. Your inquiry has been received—we will reply within one business day.',
        });
        setFormData({
          name: '',
          email: '',
          projectType: PROJECT_TYPES[1],
          message: '',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            'Unable to submit right now. Please try again or reach us directly on WhatsApp.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while sending. Please check your connection or message us on WhatsApp.',
      });
    }
  };

  const whatsappHref = buildWhatsAppUrl(composeWhatsAppText());

  return (
    <section id="contact" className="py-20 sm:py-28 border-b border-navy-border/60">
      <div
        ref={ref}
        className={`reveal ${isVisible ? 'is-visible' : ''} max-w-6xl mx-auto px-5 sm:px-8`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: CTA & Direct channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-sans font-medium uppercase tracking-editorial text-gold mb-3">
              Book a Free Consultation
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ivory leading-[1.12]">
              Ready to build a sharper site and automate the busywork?
            </h2>
            <p className="mt-4 text-base text-ivory-muted leading-relaxed">
              Share a brief overview of your business and what you want to improve. We will review your setup and come back with clear next steps.
            </p>

            <div className="mt-8 space-y-3 text-sm text-ivory/90">
              <div className="flex items-start gap-3">
                <span className="text-gold mt-0.5" aria-hidden="true">—</span>
                <span>30-minute focused consultation with zero sales pressure</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold mt-0.5" aria-hidden="true">—</span>
                <span>Clear scope, fixed price, and realistic timeline</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-gold mt-0.5" aria-hidden="true">—</span>
                <span>Practical recommendations tailored to your tools</span>
              </div>
            </div>

            <div className="mt-9 pt-7 border-t border-navy-border space-y-4">
              <div>
                <p className="text-xs uppercase tracking-editorial text-ivory-subtle mb-1">
                  Direct Email
                </p>
                <p className="text-sm sm:text-base font-medium text-ivory">
                  {siteConfig.brand.email}
                </p>
              </div>

              <div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded text-sm font-medium border border-gold/60 text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                    />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Contact form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-navy-border bg-navy-light/70 p-6 sm:p-9 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-wider text-ivory-muted mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="w-full rounded border border-navy-border bg-navy px-4 py-3 text-sm text-ivory placeholder:text-ivory-subtle/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-wider text-ivory-muted mb-2">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full rounded border border-navy-border bg-navy px-4 py-3 text-sm text-ivory placeholder:text-ivory-subtle/60 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-project-type" className="block text-xs font-medium uppercase tracking-wider text-ivory-muted mb-2">
                  Project Type
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full rounded border border-navy-border bg-navy px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-wider text-ivory-muted mb-2">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business, what isn't working today, and your target timeline."
                  className="w-full rounded border border-navy-border bg-navy px-4 py-3 text-sm text-ivory placeholder:text-ivory-subtle/60 focus:border-gold focus:outline-none resize-y"
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded border px-4 py-3 text-sm ${
                    status.type === 'success'
                      ? 'border-gold/50 bg-gold/10 text-ivory'
                      : status.type === 'fallback'
                      ? 'border-gold/40 bg-navy text-ivory-muted'
                      : status.type === 'error'
                      ? 'border-red-400/50 bg-red-950/40 text-ivory'
                      : 'border-navy-border bg-navy text-ivory-muted'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded text-sm font-semibold bg-gold text-navy hover:bg-gold-hover disabled:opacity-60 transition-colors"
                >
                  {status.type === 'submitting' ? 'Sending...' : 'Book a Free Consultation'}
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded text-sm font-medium border border-navy-border text-ivory hover:border-gold/60 hover:text-gold transition-colors"
                >
                  Continue on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
