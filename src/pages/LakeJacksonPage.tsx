import React from 'react';
import { LocalServicePage } from './LocalServicePage';
import { LakeJacksonDepth } from '../components/LakeJacksonDepth';
import { routeMeta } from '../seo';
import { lakeJacksonDepthContent, lakeJacksonPageContent } from '../content/localService';
import { siteConfig } from '../config/siteConfig';

const ORG_ID = 'https://universal-dynamic.com/#organization';
const PAGE_URL = 'https://universal-dynamic.com/services/lake-jackson-tx';

export const LakeJacksonPage: React.FC = () => {
  const meta = routeMeta['/services/lake-jackson-tx'];
  const {
    heroHeadlineMain,
    heroHeadlineHighlight,
    heroSubheadline,
    heroBody,
    heroBodyExtended,
  } = lakeJacksonPageContent;

  // WebPage + Service reference the single sitewide org @id — no duplicate ProfessionalService blob.
  const localSchema = {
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
      name: 'Web Design & Local SEO in Lake Jackson, TX',
      serviceType: ['Web Design', 'Local SEO', 'Google Cloud Website Launch', 'Texas Business Setup'],
      provider: { '@id': ORG_ID },
      areaServed: [
        { '@type': 'City', name: 'Lake Jackson', sameAs: 'https://en.wikipedia.org/wiki/Lake_Jackson,_Texas' },
        { '@type': 'City', name: 'Clute' },
        { '@type': 'City', name: 'Freeport' },
        { '@type': 'City', name: 'Richwood' },
        { '@type': 'City', name: 'Angleton' },
        { '@type': 'PostalCode', name: '77566' },
        { '@type': 'AdministrativeArea', name: 'Brazoria County, TX' },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lakeJacksonDepthContent.faq.items.map((item) => ({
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
      city="Lake Jackson"
      state="TX"
      county="Brazoria County"
      meta={meta}
      schema={localSchema}
      extraSchemas={[faqSchema]}
      geo={{ latitude: 29.0458, longitude: -95.4346 }}
      stickyCta
      heroHeadline={
        <>
          {heroHeadlineMain}{' '}
          <span className="text-gold">{heroHeadlineHighlight}</span>
        </>
      }
      heroSubheadline={heroSubheadline}
      heroBody={heroBody}
      heroBodyExtended={heroBodyExtended}
    >
      <LakeJacksonDepth />
    </LocalServicePage>
  );
};
