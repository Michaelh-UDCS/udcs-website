import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Section } from '../../components/ui/Section';
import { caseStudiesContent } from '../../content/caseStudies';

export const DemoCaseStudies: React.FC = () => {
  const { studies } = caseStudiesContent;
  const flagship = studies[0];
  const supporting = studies.slice(1, 3);

  if (!flagship) return null;

  const flagshipLocation = flagship.details.find((d) =>
    d.label.toLowerCase().includes('location'),
  );
  const flagshipRetainer = flagship.details.find((d) => d.isHighlight);
  const flagshipStatus = flagship.details.find((d) => d.isLive);

  return (
    <Section id="case-study" background="darker">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-block py-1 px-4 border border-gold/30 bg-navy/30 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 font-sans">
            Proof in the wild
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-cream mb-4 leading-tight">
            Industrial B2B &amp; lighter website launches
          </h2>
          <p className="text-cream/70 text-sm md:text-lg font-light leading-relaxed font-sans">
            Deeper systems fit industrial and B2B operators with real operational volume.
            Website-only launches below show the lighter track—owned sites without a full
            operations build.
          </p>
        </div>

        {/* Top Flagship Card — Iron Prairie Fabrication Group LLC */}
        <article className="border border-gold/35 bg-navy/30 p-6 md:p-10 mb-8 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/70 via-gold/30 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {flagship.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-gold/10 border border-gold/25 text-gold text-[10px] font-bold uppercase tracking-wider font-sans"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold/80 font-bold font-sans block mb-2">
                  {flagship.eyebrow}
                </span>
                <h3 className="font-display text-2xl md:text-4xl font-bold text-cream leading-tight mb-1">
                  {flagship.client}
                </h3>
                <p className="text-cream/55 text-xs font-sans">{flagship.location}</p>
              </div>

              <p className="text-cream/80 text-sm md:text-base font-light leading-relaxed font-sans">
                {flagship.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-sans">
                {flagship.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border border-gold/15 bg-charcoal-950/50 p-4"
                  >
                    <strong className="block text-cream text-sm font-medium mb-1">
                      {pillar.title}
                    </strong>
                    <span className="text-cream/65 text-xs font-light leading-relaxed block">
                      {pillar.subtitle}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 border border-gold/50 text-gold font-bold uppercase tracking-widest text-[11px] hover:bg-gold hover:text-charcoal-950 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
                >
                  <span>{flagship.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </a>

                <Link
                  to="/case-studies"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 border border-gold bg-gold text-charcoal-950 font-bold uppercase tracking-widest text-[11px] hover:bg-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border border-gold/20 bg-charcoal-950/60 p-6 space-y-5 font-sans">
              <dl className="space-y-3 text-xs">
                {flagshipLocation && (
                  <div className="flex justify-between gap-4 border-b border-gold/10 pb-2.5">
                    <dt className="text-cream/55">{flagshipLocation.label}</dt>
                    <dd className="text-cream font-medium text-right">{flagshipLocation.value}</dd>
                  </div>
                )}
                {flagship.details
                  .filter((d) => !d.isHighlight && !d.isLive && d !== flagshipLocation)
                  .map((detail) => (
                    <div
                      key={detail.label}
                      className="flex justify-between gap-4 border-b border-gold/10 pb-2.5"
                    >
                      <dt className="text-cream/55">{detail.label}</dt>
                      <dd className="text-cream font-medium text-right">{detail.value}</dd>
                    </div>
                  ))}
                {flagshipRetainer && (
                  <div className="flex justify-between gap-4 border-b border-gold/10 pb-2.5">
                    <dt className="text-cream/55">{flagshipRetainer.label}</dt>
                    <dd className="text-gold font-bold text-right">{flagshipRetainer.value}</dd>
                  </div>
                )}
                {flagshipStatus && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-cream/55">{flagshipStatus.label}</dt>
                    <dd className="text-emerald-400 font-medium text-right flex items-center justify-end gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      {flagshipStatus.value}
                    </dd>
                  </div>
                )}
              </dl>

              <blockquote className="border-l-2 border-gold/50 pl-4 text-cream/75 text-xs italic leading-relaxed">
                &ldquo;{flagship.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        </article>

        {/* Supporting 2-Column Grid — The Barbershop by Mike & Max Press Foundation Repair LLC */}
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

        {/* Bottom Centered CTA Pair */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/case-studies"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3.5 border border-gold bg-gold text-charcoal-950 font-bold uppercase tracking-[0.18em] text-xs hover:bg-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans w-full sm:w-auto"
          >
            <span>View Full Case Studies</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3.5 border border-gold/35 text-gold font-bold uppercase tracking-[0.18em] text-xs hover:border-gold hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans w-full sm:w-auto"
          >
            <span>Schedule a Consultation</span>
          </a>
        </div>
      </div>
    </Section>
  );
};
