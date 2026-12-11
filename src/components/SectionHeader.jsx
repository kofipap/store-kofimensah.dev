import { useReveal } from '../hooks/useReveal';

export default function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const { ref, isVisible } = useReveal();
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} max-w-2xl ${alignment}`}
    >
      <p className="text-xs font-sans font-medium uppercase tracking-editorial text-gold mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ivory leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-ivory-muted leading-relaxed">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-6 h-px w-14 bg-gold/60 ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
}
