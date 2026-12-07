import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Section } from './ui/Section';
import { CaseStudyScreenshot } from './case-studies/CaseStudyScreenshot';
import { caseStudiesContent } from '../content/caseStudies';

/**
 * Homepage portfolio proof — real ATF screenshots + Visit live site for every launch.
 * Full StudyLayout lives on /case-studies.
 */
export const CaseStudy: React.FC = () => {
  const {
    sectionId,
    homeBadge,
    homeHeading,
    homeSubhead,
    viewAllLabel,
    viewAllHref,
    homeConsultLabel,
    homeConsultHref,
    studies,
  } = caseStudiesContent;

  if (!studies?.length) return null;

  return (
    <Section id={sectionId} background="gradient">
      <div className="reveal-on-scroll max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <span className="inline-block py-1 px-4 border border-gold/30 rounded-none bg-navy/30 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 font-sans">
            {homeBadge}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-cream mb-4">{homeHeading}</h2>
          <p className="text-cream/60 max-w-2xl mx-auto font-light text-base md:text-lg font-sans">
            {homeSubhead}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
          {studies.map((study) => (
            <article
              key={study.id}
              className="border border-gold/30 bg-navy/25 flex flex-col overflow-hidden"
            >
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-b border-gold/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                aria-label={`${study.ctaLabel}: ${study.client}`}
              >
                <CaseStudyScreenshot
                  shots={study.screenshots}
                  variant="desktop"
                  loading="lazy"
                  className="border-0"
                />
              </a>

              <div className="p-5 md:p-6 flex flex-col flex-1">
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold/80 font-bold font-sans block mb-2">
                  {study.eyebrow}
                </span>
                <h3 className="text-xl md:text-2xl font-display font-bold text-cream leading-tight mb-1">
                  {study.client}
                </h3>
                <p className="text-cream/65 text-xs font-sans mb-3">{study.location}</p>
                <p className="text-cream/75 text-sm font-light leading-relaxed font-sans mb-5 flex-1">
                  {study.homeTeaser}
                </p>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 border border-gold/50 text-gold font-bold uppercase tracking-widest text-[11px] hover:bg-gold hover:text-charcoal-950 transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
                  >
                    {study.ctaLabel}{' '}
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </a>
                  <Link
                    to={`${viewAllHref}#${study.id}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 text-cream/70 hover:text-gold text-[11px] font-bold uppercase tracking-widest transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
                  >
                    Full case study <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={viewAllHref}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3 border border-gold bg-gold text-charcoal-950 font-bold uppercase tracking-widest text-xs hover:bg-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold font-sans"
          >
            {viewAllLabel} <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
          <a
            href={homeConsultHref}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-8 py-3 border border-gold/35 text-gold font-bold uppercase tracking-widest text-xs hover:border-gold transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {homeConsultLabel}
          </a>
        </div>
      </div>
    </Section>
  );
};
