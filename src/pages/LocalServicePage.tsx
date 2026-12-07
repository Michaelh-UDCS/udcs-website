import React from 'react';
import { Head } from 'vite-react-ssg';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Contact } from '../components/Contact';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { localServiceContent } from '../content/localService';
import { BreadcrumbNav } from '../components/BreadcrumbNav';

export interface LocalServiceProps {
  city: string;
  state: string;
  county: string;
  meta: {
    title: string;
    description: string;
    canonical: string;
    robots?: string;
  };
  /** Primary JSON-LD graph for this route (WebPage/Service — not a duplicate org node). */
  schema: object;
  /** Optional extra JSON-LD graphs (e.g. FAQPage) injected beside the primary schema. */
  extraSchemas?: object[];
  /** Map pin — kept separate from schema so org graphs stay single-sourced. */
  geo: {
    latitude: number;
    longitude: number;
  };
  /** Localized depth sections rendered after the hero, before the map. */
  children?: React.ReactNode;
  heroHeadline: React.ReactNode;
  heroSubheadline: React.ReactNode;
  /** Short above-the-fold copy (mobile ATF). */
  heroBody: string;
  /** Optional longer GEO paragraph shown below the CTA / on md+. */
  heroBodyExtended?: string;
  /** Mount sticky mobile consult bar (needs sticky-cta island injection). */
  stickyCta?: boolean;
}

const LocalHero: React.FC<{ props: LocalServiceProps }> = ({ props }) => {
  const { heroTagline, ctaButtonText } = localServiceContent;

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-charcoal-950 pt-28 pb-16 md:pt-32">
      <div className="hero-glow-layer pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center flex flex-col items-center">
        <BreadcrumbNav
          className="self-start mb-6 md:mb-8 text-left w-full max-w-4xl"
          currentHref={props.meta.canonical}
          items={[{ name: `${props.city}, ${props.state}`, href: props.meta.canonical.replace('https://universal-dynamic.com', '') || '/' }]}
        />
        <div className="mb-6 max-w-4xl w-full">
          <span className="inline-block py-1.5 px-6 border border-gold/30 rounded-none bg-navy text-gold-muted text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase mb-5 md:mb-8">
            {heroTagline} | {props.city}, {props.state}
          </span>

          <h1 className="font-display font-medium text-[2rem] leading-[1.1] sm:text-6xl md:text-7xl sm:leading-[1.05] tracking-tight text-white mb-4 md:mb-6">
            {props.heroHeadline}
            <span className="block text-lg sm:text-3xl md:text-4xl font-light text-cream/80 mt-3 md:mt-4 tracking-normal font-sans">
              {props.heroSubheadline}
            </span>
          </h1>

          {/* Short ATF answer — keeps CTA above the fold on mobile */}
          <p className="text-cream/80 text-sm md:text-xl max-w-2xl mx-auto mb-6 md:mb-8 font-light leading-relaxed tracking-wide font-sans">
            {props.heroBody}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 w-full max-w-md sm:max-w-none mx-auto mb-6 md:mb-0">
            <a
              href="#contact"
              className="group relative w-full sm:w-auto px-10 py-4 min-h-11 border border-gold bg-gold text-charcoal-950 font-bold tracking-[0.2em] uppercase text-xs overflow-hidden transition-all duration-500 hover:bg-gold/90 inline-flex items-center justify-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span className="relative z-10 flex items-center gap-3">
                {ctaButtonText}{' '}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          </div>

          {props.heroBodyExtended ? (
            <p className="text-cream/70 text-sm md:text-base max-w-2xl mx-auto mt-6 md:mt-10 font-light leading-relaxed font-sans">
              {props.heroBodyExtended}
            </p>
          ) : null}
        </div>
      </div>
      <div
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 text-gold/50 animate-bounce-subtle pointer-events-none"
        aria-hidden="true"
      >
        <ChevronDown className="w-6 h-6" strokeWidth={1} />
      </div>
    </section>
  );
};

export const LocalServicePage: React.FC<LocalServiceProps> = (props) => {
  const { mapHeadingPrefix, mapBodyTemplate } = localServiceContent;
  const { latitude, longitude } = props.geo;

  return (
    <main id="main-content">
      <Head>
        <title>{props.meta.title}</title>
        <meta name="description" content={props.meta.description} />
        {props.meta.robots && <meta name="robots" content={props.meta.robots} />}
        <link rel="canonical" href={props.meta.canonical} />
        <meta property="og:url" content={props.meta.canonical} />
        <meta property="og:title" content={props.meta.title} />
        <meta property="og:description" content={props.meta.description} />
        <meta name="twitter:url" content={props.meta.canonical} />
        <meta name="twitter:title" content={props.meta.title} />
        <meta name="twitter:description" content={props.meta.description} />
        <script type="application/ld+json">{JSON.stringify(props.schema)}</script>
        {props.extraSchemas?.map((extra, index) => (
          <script key={index} type="application/ld+json">{JSON.stringify(extra)}</script>
        ))}
      </Head>

      <LocalHero props={props} />

      {/* Local-unique spine only — no homepage Comparison/Solutions reuse */}
      {props.children}

      <section className="bg-charcoal-900 py-24 relative overflow-hidden border-t border-navy">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display text-white mb-6">
              {mapHeadingPrefix} {props.city}, {props.state}
            </h2>
            <p className="text-cream/70 text-lg md:text-xl font-light font-sans max-w-2xl mx-auto">
              {mapBodyTemplate.replace('{county}', props.county)}
            </p>
          </div>
          <div className="w-full h-96 rounded-none border border-gold/30 overflow-hidden shadow-2xl">
            <iframe
              title={`Interactive service area map for ${props.city}, ${props.state} and ${props.county}`}
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              loading="lazy"
              referrerPolicy="no-referrer"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.05}%2C${latitude - 0.05}%2C${longitude + 0.05}%2C${latitude + 0.05}&layer=mapnik&marker=${latitude}%2C${longitude}`}
              style={{ border: '1px solid black', filter: 'grayscale(60%) invert(90%) hue-rotate(180deg)' }}
            ></iframe>
          </div>
        </div>
      </section>

      <Contact />
      {props.stickyCta ? <StickyMobileCta /> : null}
    </main>
  );
};
