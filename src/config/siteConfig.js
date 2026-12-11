/**
 * Centralized configuration for Kofipap Digital.
 * Replace every [PLACEHOLDER] value before deploying to production.
 */
export const siteConfig = {
  brand: {
    name: 'Kofipap Digital',
    tagline: 'Websites & AI Automation Studio',
    email: 'solomonmensah@kofimensah.dev', // e.g. hello@kofipapdigital.com
    whatsappNumber: '233506423627', // Digits only with country code for wa.me links, e.g. '15551234567'
    whatsappDisplay: '+233 50 642 3627', // Human-readable format, e.g. '+1 (555) 123-4567'
    whatsappDefaultMessage:
      'Hello Kofipap Digital, I would like to book a free consultation regarding a website or automation project.',
    location: '[YOUR CITY, COUNTRY]',
    copyrightYear: new Date().getFullYear(),
  },

  /**
   * Formspree setup:
   * 1. Create a form at https://formspree.io
   * 2. Replace '[FORMSPREE FORM ID]' with your ID (e.g. 'mnqkyzpw')
   */
  formspree: {
    formId: 'maejebrj',
  },

  socials: [
    { name: 'LinkedIn', href: '[LINKEDIN URL]', key: 'linkedin' },
    { name: 'X', href: '[X / TWITTER URL]', key: 'x' },
    { name: 'GitHub', href: '[GITHUB URL]', key: 'github' },
  ],

  navLinks: [
    { label: 'Services', href: '#services' },
    { label: 'Selected Work', href: '#work' },
    { label: 'How It Works', href: '#process' },
    { label: 'Packages', href: '#packages' },
    { label: 'FAQ', href: '#faq' },
  ],

  services: [
    {
      id: 'websites',
      number: '01',
      title: 'Professional Websites',
      summary:
        'Fast, credible websites structured to turn first-time visitors into booked calls and qualified inquiries.',
      outcomes: [
        'Tailored design built around your buyers',
        'Clean mobile performance & technical SEO',
        'Clear calls-to-action that convert',
      ],
    },
    {
      id: 'ai-agents',
      number: '02',
      title: 'AI Agents & Chatbots',
      summary:
        'Trained assistants that answer customer questions, qualify leads, and schedule appointments around the clock.',
      outcomes: [
        'Grounded strictly in your business knowledge',
        'Instant lead capture & calendar handoff',
        'Consistent tone with human escalation rules',
      ],
    },
    {
      id: 'n8n-automation',
      number: '03',
      title: 'Workflow Automation with n8n',
      summary:
        'Reliable behind-the-scenes workflows that connect your forms, CRM, email, and calendar without manual copy-pasting.',
      outcomes: [
        'Automated lead routing & instant follow-ups',
        'Booking confirmations & reminder sequences',
        'Full ownership of self-hosted or cloud workflows',
      ],
    },
  ],

  /**
   * Selected Work:
   * - Set `image` to a public path (e.g. '/images/it-support.webp') or URL to display a real screenshot.
   * - Leave `image` empty ('') to show the built-in architectural preview graphic.
   * - Update `liveUrl` when your live case study or demo URL is ready.
   */
  projects: [
    {
      id: 'ai-it-support',
      title: 'AI IT Support Platform',
      category: 'AI Agents · Knowledge Triage',
      summary:
        'An automated support portal that resolves recurring IT tickets using internal documentation and routes complex issues straight to the right engineer.',
      deliverables: ['Custom Web Portal', 'RAG Support Agent', 'Ticket Routing Workflow'],
      image: '/images/ai-it-support.png',
      imageAlt: 'AI IT Support Platform interface preview',
      liveUrl: '[PROJECT LINK 1]',
      previewVariant: 'support',
    },
    {
      id: 'clinic-booking',
      title: 'Clinic Website with Booking Automation',
      category: 'Web Design · n8n Scheduling',
      summary:
        'A calm, patient-friendly clinic website paired with automated appointment intake, calendar syncing, and reminder workflows that reduce no-shows.',
      deliverables: ['Conversion Website', 'Automated Intake', 'WhatsApp & Email Reminders'],
      image: '/images/clinic-booking.png',
      imageAlt: 'Clinic Website with Booking Automation preview',
      liveUrl: '[PROJECT LINK 2]',
      previewVariant: 'clinic',
    },
    {
      id: 'real-estate-leads',
      title: 'Real Estate Listing Site with Lead Capture',
      category: 'Property Showcase · Lead Automation',
      summary:
        'A high-trust property showcase engineered for fast filtering, instant inquiry capture, and automated CRM follow-up for sales agents.',
      deliverables: ['Responsive Property Catalog', 'AI Inquiry Assistant', 'CRM Lead Sync'],
      image: '/images/real-estate.png',
      imageAlt: 'Real Estate Listing Site with Lead Capture preview',
      liveUrl: '[PROJECT LINK 3]',
      previewVariant: 'realestate',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Discovery',
      description:
        'We audit your current website, lead flow, and repetitive bottlenecks to define clear business priorities and scope.',
    },
    {
      step: '02',
      title: 'Design',
      description:
        'We map the user journey, messaging hierarchy, and automation architecture—so you approve the blueprint before engineering begins.',
    },
    {
      step: '03',
      title: 'Build',
      description:
        'Your website, AI agents, and n8n workflows are developed, connected, and tested end-to-end against real scenarios.',
    },
    {
      step: '04',
      title: 'Launch & Support',
      description:
        'We deploy cleanly to production, hand over documentation and training, and remain available for updates as your business grows.',
    },
  ],

  differentiators: [
    {
      title: 'Design & Automation Under One Roof',
      description:
        'No handoff gaps between a web designer and an automation freelancer. Your front-end experience and back-end workflows are engineered as one system.',
    },
    {
      title: 'Focused, Predictable Delivery',
      description:
        'Clear milestones, lean builds without bloated plugins, and practical timelines you can plan your launch around.',
    },
    {
      title: 'Direct, Plain-English Communication',
      description:
        'You speak directly with the people designing and building your system—no jargon, no hidden layers, and regular progress check-ins.',
    },
    {
      title: 'Ongoing Support & Ownership',
      description:
        'You own your domain, code, and n8n workflows outright, backed by optional maintenance and optimization after launch.',
    },
  ],

  /**
   * Packages: Replace bracketed placeholder pricing with your actual rates.
   */
  packages: [
    {
      name: 'Starter',
      price: '[$39]',
      billingNote: 'One-time project fee · [5 Working Days]',
      description:
        'For businesses that need a refined, trustworthy online presence ready to capture inquiries.',
      featured: false,
      features: [
        'Custom responsive landing page or core website',
        'Mobile-first layout & on-page SEO foundation',
        'Contact form with instant email or WhatsApp routing',
        'Speed optimization & clean static deployment',
        'Post-launch handover & walkthrough',
      ],
      ctaLabel: 'Discuss Starter',
    },
    {
      name: 'Business',
      price: '[$69]',
      billingNote: 'One-time project fee · [5 Working Days]',
      description:
        'Our flagship package combining a conversion-focused website with practical AI and n8n automation.',
      featured: true,
      features: [
        'Multi-section or multi-page custom business website',
        'Custom AI chatbot trained on your services & FAQs',
        'n8n workflow automation (CRM sync, bookings & follow-ups)',
        'Lead qualification & calendar booking integration',
        '30 days of post-launch monitoring & refinements',
      ],
      ctaLabel: 'Book Business Scope',
    },
    {
      name: 'Custom',
      price: '[CUSTOM QUOTE]',
      billingNote: 'Tailored scope · Retainer or project basis',
      description:
        'For teams requiring multi-agent workflows, internal portals, or bespoke API integrations.',
      featured: false,
      features: [
        'Bespoke web application or client-facing portal',
        'Multi-step AI agents with tool use & escalation logic',
        'Complex n8n pipelines across ERP, CRM & billing tools',
        'Self-hosted automation setup & security review',
        'Dedicated ongoing support & iteration plan',
      ],
      ctaLabel: 'Request Custom Quote',
    },
  ],

  faqs: [
    {
      question: 'How long does a typical website and automation project take?',
      answer:
        'Focused Starter websites typically move from discovery to launch within a few weeks, while Business builds that include custom AI agents and n8n workflows take slightly longer depending on integration complexity. You receive a concrete schedule before we start.',
    },
    {
      question: 'Do I own my website and n8n workflows once the project is finished?',
      answer:
        'Yes. Upon final payment, you retain full ownership of your website code, domain setup, and workflow configurations. Nothing is locked behind proprietary subscriptions.',
    },
    {
      question: 'How do you make sure an AI chatbot does not give inaccurate answers?',
      answer:
        'We constrain the assistant to verified documents, service pages, and FAQs you approve, define strict fallback rules when information is missing, and configure seamless handoff to a human team member when needed.',
    },
    {
      question: 'Can you automate our existing tools without replacing what already works?',
      answer:
        'In most cases, yes. With n8n, we connect the tools your team already relies on—such as Google Workspace, HubSpot, Calendly, WhatsApp, Notion, or Stripe—so data flows cleanly without disrupting daily operations.',
    },
    {
      question: 'What happens after launch if we need updates or new automations?',
      answer:
        'Every project includes a post-launch support window to ensure everything runs smoothly. Beyond that, you can book ad-hoc updates or choose an ongoing care plan for continuous improvements.',
    },
    {
      question: 'What do you need from us to get started?',
      answer:
        'Just book a free consultation. We will discuss your business goals, review your current setup, and outline what content, brand assets, or tool access we need so getting started feels effortless.',
    },
  ],
};

/**
 * Builds a clean wa.me URL when a valid phone number is configured,
 * or falls back to null so the UI can handle unconfigured placeholders gracefully.
 */
export function buildWhatsAppUrl(customText) {
  const raw = siteConfig.brand.whatsappNumber || '';
  const digits = raw.replace(/[^\d]/g, '');
  const text = encodeURIComponent(customText || siteConfig.brand.whatsappDefaultMessage);
  if (!digits) {
    // Fallback link using WhatsApp Web share intent when placeholder isn't replaced yet
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${digits}?text=${text}`;
}
