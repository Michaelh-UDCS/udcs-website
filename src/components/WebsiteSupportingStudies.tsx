import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Section } from './ui/Section';
import { caseStudiesContent } from '../content/caseStudies';

/**
 * Lighter website launches (Barbershop, Max Press) — proof/trust for /websites.
 * Industrial flagship stays on / via DemoCaseStudies; full set on /case-studies.
 */
export const WebsiteSupportingStudies: React.FC = () => {
  const { studies, viewAllLabel, viewAllHref, homeConsultLabel, homeConsultHref } =
    caseStudiesContent;
  const supporting = studies.slice(1, 3);

  if (!supporting.length) return null;

  return (
    <Section id="website-proof" background="darker" className="!pt-4 md:!pt-6">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-block py-1 px-4 border border-gold/30 bg-navy/30 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 font-sans">
            More proof
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4 leading-tight">
            Lighter website launches—owned, not rented
          </h2>
          <p className="text-cream/70 text-sm md:text-base font-light leading-relaxed font-sans">
            Local service businesses that needed a clean site they own and help getting found—without
            a full operations build.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {supporting.map((study) => {
            const priorPackage = study.details.find((d) =>
              d.label.toLowerCase().includes('prior package'),
            );
            const retainer = study.details.find((d) => d.isHighlight);
            const status = study.details.find((d) => d.isLive);

            return (
              <article
                key={study.id}
                className="border border-gold/25 bg-navy/20 p-6 md:p-8 flex flex-col justify-between relative"
              >
                <div
                  className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/40 to-transparent"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold uppercase tracking-wider font-sans"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold/80 font-bold font-sans block mb-1.5">
                    {study.eyebrow}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-cream leading-tight mb-1">
                    {study.client}
                  </h3>
                  <p className="text-cream/55 text-xs font-sans mb-4">{study.location}</p>

                  <p className="text-cream/75 text-sm font-light leading-relaxed font-sans mb-5">
                    {study.pillars.map((p) => p.subtitle).join(' ')}
                  </p>

                  <dl className="space-y-2 text-xs font-sans border-y border-gold/15 py-3.5 mb-5">
                    {priorPackage && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-cream/55">{priorPackage.label}</dt>
                        <dd className="text-red-300/85 font-medium text-right">
                          {priorPackage.value}
                        </dd>
                      </div>
                    )}
                    {retainer && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-cream/55">{retainer.label}</dt>
                        <dd className="text-gold font-bold text-right">{retainer.value}</dd>
                      </div>
                    )}
                    {status && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-cream/55">{status.label}</dt>
                        <dd className="text-emerald-400 font-medium text-right flex items-center justify-end gap-1.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                            aria-hidden="true"
                          />
                          {status.value}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <blockquote className="text-cream/65 text-xs italic leading-relaxed font-sans mb-6">
                    &ldquo;{study.quote}&rdquo;
                  </blockquote>
                </div>

                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 w-fit px-5 py-2.5 border border-gold/45 text-gold font-bold uppercase tracking-widest text-[11px] hover:bg-gold hover:text-charcoal-950 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
                >
                  <span>{study.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to={viewAllHref}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3.5 border border-gold bg-gold text-charcoal-950 font-bold uppercase tracking-[0.18em] text-xs hover:bg-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans w-full sm:w-auto"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <a
            href={homeConsultHref}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3.5 border border-gold/35 text-gold font-bold uppercase tracking-[0.18em] text-xs hover:border-gold hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans w-full sm:w-auto"
          >
            <span>{homeConsultLabel}</span>
          </a>
        </div>
      </div>
    </Section>
  );
};
