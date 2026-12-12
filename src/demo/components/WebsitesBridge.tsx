import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../components/ui/Section';

/** Single thin bridge from industrial home → /websites (no cards, no fee math). */
export const WebsitesBridge: React.FC = () => {
  return (
    <Section background="dark" className="!py-12 md:!py-14">
      <div className="reveal-on-scroll max-w-3xl mx-auto text-center">
        <p className="text-cream/80 text-sm sm:text-base md:text-lg font-light leading-relaxed font-sans mb-5">
          Need a site you own—not an operations system? Start on the website track.
        </p>
        <a
          href="/websites"
          className="inline-flex items-center gap-2 text-gold hover:text-cream transition-colors font-sans text-sm uppercase tracking-[0.18em] font-bold focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          See website options
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
};
