import React from 'react';
import { LocalServicePage } from './LocalServicePage';
import { LakeJacksonDepth } from '../components/LakeJacksonDepth';
import { routeMeta } from '../seo';
import { lakeJacksonDepthContent, lakeJacksonPageContent } from '../content/localService';
import { siteConfig, ogImageAbsolute } from '../config/siteConfig';

export const LakeJacksonPage: React.FC = () => {
  const meta = routeMeta['/services/lake-jackson-tx'];
  const { heroHeadlineMain, heroHeadlineHighlight, heroSubheadline, heroBody } = lakeJacksonPageContent;

  const localSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Universal Dynamic Consulting Services LLC - Lake Jackson",
    "alternateName": "Universal Dynamic",
    "url": "https://universal-dynamic.com/services/lake-jackson-tx",
    "logo": ogImageAbsolute,
    "image": ogImageAbsolute,
    "datePublished": siteConfig.publishedAt,
    "dateModified": siteConfig.updatedAt,
    "description": meta.description,
    "email": siteConfig.email,
    "telephone": siteConfig.phoneE164,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lake Jackson",
      "addressRegion": "TX",
      "postalCode": "77566",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 29.0458,
      "longitude": -95.4346
    },
    "priceRange": "$$",
    "areaServed": [
      { "@type": "City", "name": "Lake Jackson", "sameAs": "https://en.wikipedia.org/wiki/Lake_Jackson,_Texas" },
      { "@type": "City", "name": "Clute" },
      { "@type": "City", "name": "Freeport" },
      { "@type": "City", "name": "Richwood" },
      { "@type": "City", "name": "Angleton" },
      { "@type": "PostalCode", "name": "77566" }
    ],
    "serviceType": [
      "Rapid Cloud Web Architecture",
      "Google Cloud & Firebase Website Deployment",
      "Local SEO & Citation Setup",
      "Web Design",
      "SAM.gov / UEI / CAGE Code Setup",
      "WOSB & MBE Certification Setup"
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": lakeJacksonDepthContent.faq.items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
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
      heroHeadline={
        <>
          {heroHeadlineMain} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cream to-gold">{heroHeadlineHighlight}</span>
        </>
      }
      heroSubheadline={heroSubheadline}
      heroBody={heroBody}
    >
      <LakeJacksonDepth />
    </LocalServicePage>
  );
};
