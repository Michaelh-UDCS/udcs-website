import React from 'react';
import { Link } from 'react-router-dom';
import { LocalServicePage } from './LocalServicePage';
import { Section } from '../components/ui/Section';
import { routeMeta } from '../seo';
import { brazoriaCountyContent } from '../content/brazoriaCounty';
import { siteConfig } from '../config/siteConfig';

const ORG_ID = 'https://universal-dynamic.com/#organization';
const PAGE_URL = 'https://universal-dynamic.com/services/brazoria-county-tx';

export const BrazoriaCountyPage: React.FC = () => {
  const meta = routeMeta['/services/brazoria-county-tx'];
  const {
    heroHeadlineMain,
    heroHeadlineHighlight,
    heroSubheadline,
    heroBody,
    heroBodyExtended,
    countyStory,
    corridors,
    offer,
    cta,
    faq,
  } = brazoriaCountyContent;

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    name: meta.title,
    url: PAGE_URL,
    description: meta.description,
    datePublished: siteConfig.publishedAt,
    dateModified: siteConfig.updatedAt,
    isPartOf: {
      '@type': 'WebSite',
      name: siteConfig.alternateName,
      url: `${siteConfig.domain}/`,
    },
    about: { '@id': ORG_ID },
    provider: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'Service',
      name: 'Web Design & Local SEO in Brazoria County, TX',
      serviceType: ['Web Design', 'Local SEO', 'Google Cloud Website Launch'],
      provider: { '@id': ORG_ID },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Brazoria County, TX',
      },
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <LocalServicePage
      city="Brazoria County"
      state="TX"
      county="Brazoria County"
      meta={meta}
      schema={pageSchema}
      extraSchemas={[faqSchema]}
      geo={{ latitude: 29.1694, longitude: -95.4346 }}
      stickyCta
      heroHeadline={
        <>
          {heroHeadlineMain} <span className="text-gold">{heroHeadlineHighlight}</span>
        </>
      }
      heroSubheadline={heroSubheadline}
      heroBody={heroBody}
      heroBodyExtended={heroBodyExtended}
    >
      <Section id="county-story" background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{countyStory.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{countyStory.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{countyStory.body}</p>
          <ul className="space-y-3 text-cream/80 text-base font-light">
            {countyStory.points.map((point) => (
              <li key={point} className="sol-check pl-1">
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link
              to={cta.lakeJacksonHref}
              className="text-gold underline hover:text-gold/80 font-medium focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {cta.lakeJacksonLabel}
            </Link>
          </p>
        </div>
      </Section>

      <Section id="corridors">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{corridors.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-10">{corridors.heading}</h2>
          <ol className="space-y-8">
            {corridors.items.map((item, index) => (
              <li key={item.title} className="border-l border-gold/30 pl-6">
                <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">
                  Corridor {index + 1}
                </p>
                <h3 className="font-display text-2xl text-cream mb-2">{item.title}</h3>
                <p className="text-cream/70 font-light leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="offer" background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{offer.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{offer.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{offer.body}</p>
          <ul className="space-y-3 text-cream/80 text-base font-light mb-10">
            {offer.points.map((point) => (
              <li key={point} className="sol-check pl-1">
                {point}
              </li>
            ))}
          </ul>
          <Link
            to={cta.contactHref}
            className="inline-flex items-center min-h-11 px-8 py-3 bg-gold text-charcoal-950 font-bold tracking-[0.2em] uppercase text-xs border border-gold hover:bg-gold/90 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {cta.contactLabel}
          </Link>
        </div>
      </Section>

      <Section id={faq.sectionId}>
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{faq.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-10">{faq.heading}</h2>
          <div className="space-y-4">
            {faq.items.map((item) => (
              <details
                key={item.question}
                className="group border border-gold/20 bg-navy/10 open:border-gold/40"
              >
                <summary className="cursor-pointer list-none px-5 py-4 text-left text-cream font-medium flex items-center justify-between gap-4">
                  <span>{item.question}</span>
                  <span className="text-gold text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-cream/75 font-light leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </LocalServicePage>
  );
};
