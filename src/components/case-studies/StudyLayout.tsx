import React from 'react';
import { Card } from '../ui/Card';
import { ExternalLink } from 'lucide-react';
import type { CaseStudyItem } from '../../content/caseStudies';
import { CaseStudyScreenshot } from './CaseStudyScreenshot';

function PillarIcon() {
  return <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />;
}

/** Full case study composition — portfolio depth for /case-studies + optional home flagship. */
export const StudyLayout: React.FC<{ study: CaseStudyItem; priority?: boolean }> = ({
  study,
  priority = false,
}) => (
  <Card className="border border-gold/30 bg-navy/30 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-72 h-72 bg-gold/[0.06] rounded-full pointer-events-none" aria-hidden="true" />

    <div className="mb-8 space-y-3">
      <a
        href={study.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block border border-gold/20 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-label={`${study.ctaLabel}: ${study.client}`}
      >
        <CaseStudyScreenshot
          shots={study.screenshots}
          variant="desktop"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      </a>
      <p className="text-[11px] text-cream/55 font-sans">
        Live homepage capture ·{' '}
        <a
          href={study.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold underline underline-offset-4 decoration-gold/40 hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {study.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
        </a>
      </p>

      <div className="flex flex-wrap items-start gap-4">
        <div className="max-w-[220px] md:max-w-[180px] border border-gold/20 bg-charcoal-950/50 p-2">
          <CaseStudyScreenshot shots={study.screenshots} variant="mobile" loading="lazy" />
          <p className="mt-2 text-[10px] text-cream/50 font-sans text-center uppercase tracking-wider">
            Mobile ATF
          </p>
        </div>

        {study.featureShot && (
          <div className="flex-1 min-w-[220px] max-w-xl border border-gold/20 bg-charcoal-950/50 overflow-hidden">
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label={`${study.featureShot.caption}: ${study.client}`}
            >
              <div
                className="bg-charcoal-950"
                style={{
                  position: 'relative',
                  width: '100%',
                  overflow: 'hidden',
                  aspectRatio: `${study.featureShot.width} / ${study.featureShot.height}`,
                }}
              >
                <picture>
                  <source srcSet={study.featureShot.avif} type="image/avif" />
                  <source srcSet={study.featureShot.webp} type="image/webp" />
                  <img
                    src={study.featureShot.webp}
                    alt={study.featureShot.alt}
                    width={study.featureShot.width}
                    height={study.featureShot.height}
                    loading="lazy"
                    decoding="async"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top',
                    }}
                  />
                </picture>
              </div>
            </a>
            <p className="px-3 py-2 text-[10px] text-cream/50 font-sans uppercase tracking-wider">
              {study.featureShot.caption}
            </p>
          </div>
        )}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gold/10 border border-gold/30 text-gold text-[11px] font-bold uppercase tracking-wider font-sans"
            >
              {tag}
            </span>
          ))}
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold/80 font-bold font-sans block mb-2">
            {study.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-cream leading-tight">
            {study.client}
          </h2>
        </div>

        <p className="text-cream/75 text-sm md:text-base font-light leading-relaxed font-sans">
          {study.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 font-sans">
          {study.pillars.map((pillar) => (
            <div key={pillar.title} className="flex items-start gap-3 bg-charcoal-950/40 p-4 border border-gold/10">
              <PillarIcon />
              <div>
                <strong className="block text-cream text-sm font-medium">{pillar.title}</strong>
                <span className="text-cream/60 text-xs font-light">{pillar.subtitle}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-gold/10 pt-4 font-sans">
          <h3 className="text-xs uppercase tracking-widest text-gold font-bold mb-3">{study.deliverablesTitle}</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-cream/80">
            {study.deliverables.map((item) => (
              <li key={item} className="sol-check">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 font-sans">
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 min-h-11 px-8 py-3.5 bg-transparent border border-gold text-gold font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-charcoal-950 transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {study.ctaLabel} <ExternalLink className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-6 bg-charcoal-950/60 border border-gold/20 p-6 md:p-8 font-sans">
        <div className="border-b border-gold/10 pb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold block mb-2">
            {study.capabilitiesTitle}
          </span>
          <h3 className="text-xl font-display font-bold text-cream mb-3">{study.capabilitiesHeading}</h3>
          <p className="text-cream/60 text-xs font-light leading-relaxed">{study.capabilitiesDescription}</p>
        </div>

        <div className="space-y-3">
          {study.details.map((detail, idx) => (
            <div
              key={detail.label}
              className={`flex items-center justify-between gap-4 py-2 text-xs ${
                idx < study.details.length - 1 ? 'border-b border-white/5' : ''
              }`}
            >
              <span className="text-cream/60 shrink-0">{detail.label}</span>
              {detail.isLive ? (
                <span className="text-emerald-400 font-medium flex items-center gap-1.5 text-right">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                  {detail.value}
                </span>
              ) : (
                <span className={`text-right ${detail.isHighlight ? 'text-gold font-bold' : 'text-cream font-medium'}`}>
                  {detail.value}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="bg-navy/40 p-4 border border-gold/10 mt-auto">
          <p
            className={`text-xs text-cream/70 italic leading-relaxed ${
              study.quoteAttribution ? 'text-left' : 'text-center'
            }`}
          >
            &ldquo;{study.quote}&rdquo;
          </p>
          {study.quoteAttribution && (
            <p className="mt-3 text-[10px] text-cream/55 font-sans not-italic tracking-wide">
              — {study.quoteAttribution}
            </p>
          )}
        </div>
      </div>
    </div>
  </Card>
);
