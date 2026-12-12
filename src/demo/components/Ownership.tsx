import React from 'react';
import { Linkedin, ArrowUpRight } from 'lucide-react';
import { Section } from '../../components/ui/Section';
import { demoContent } from '../content';

export const Ownership: React.FC = () => {
  const { founder } = demoContent;

  return (
    <Section id="founder" background="gradient">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        {/* Part A — Founder Authority Dossier */}
        <article className="border border-gold/30 bg-navy/30 p-8 md:p-10 relative overflow-hidden mb-12">
          <div
            className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/70 via-gold/30 to-transparent"
            aria-hidden="true"
          />

          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
            <div
              className="w-16 h-16 border border-gold/40 bg-charcoal-950/70 font-display font-bold text-2xl text-gold flex items-center justify-center shrink-0 tracking-wider select-none"
              aria-hidden="true"
            >
              MH
            </div>

            <div className="flex-1 min-w-0">
              <span className="inline-block py-1 px-3 border border-gold/30 bg-charcoal-950/50 text-gold text-[11px] font-bold uppercase tracking-[0.2em] mb-4 font-sans">
                {founder.badge}
              </span>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-cream leading-tight mb-5">
                {founder.heading}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-4 mb-5 border-b border-gold/15">
                <div>
                  <p className="font-display text-xl font-bold text-cream">
                    {founder.founderName}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold font-bold font-sans mt-0.5">
                    {founder.founderTitle}
                  </p>
                </div>

                <a
                  href={founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="md:ml-auto inline-flex items-center gap-2 min-h-11 px-4 py-2 border border-gold/30 bg-charcoal-950/50 text-gold text-[11px] font-bold uppercase tracking-[0.16em] hover:bg-gold hover:text-charcoal-950 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Linkedin className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>

              <p className="text-cream/80 text-sm md:text-base font-light leading-relaxed font-sans">
                {founder.founderBio}
              </p>
            </div>
          </div>
        </article>

        {/* Part B — Zero Lock-In. You Own the Keys. */}
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
          <p className="text-gold font-bold tracking-[0.2em] uppercase text-xs mb-3 font-sans">
            {founder.ownershipEyebrow}
          </p>
          <h3 className="font-display text-2xl md:text-4xl font-bold text-cream leading-snug">
            {founder.ownershipHeadline}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {founder.steps.map((step) => (
            <article
              key={step.num}
              className="border border-gold/25 bg-navy/20 p-6 md:p-7 relative flex flex-col"
            >
              <div
                className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/40 to-transparent"
                aria-hidden="true"
              />
              <span className="font-display text-3xl font-bold text-gold leading-none mb-4 block">
                {step.num}
              </span>
              <h4 className="font-display text-xl font-bold text-cream mb-3 leading-snug">
                {step.title}
              </h4>
              <p className="text-cream/75 text-sm font-light leading-relaxed font-sans">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};
