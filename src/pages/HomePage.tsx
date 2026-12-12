import React from 'react';
import { Head } from 'vite-react-ssg';
import { routeMeta } from '../seo';
import { Hero } from '../components/Hero';
import { Comparison } from '../components/Comparison';
import { HowItWorks } from '../components/HowItWorks';
import { CaseStudy } from '../components/CaseStudy';
import { WebsiteSupportingStudies } from '../components/WebsiteSupportingStudies';
import { Contact } from '../components/Contact';
import { Faq } from '../components/Faq';
import { StickyMobileCta } from '../components/StickyMobileCta';

import { faqContent } from '../content/faq';
import { siteConfig } from '../config/siteConfig';

export const HomePage: React.FC = () => {
    const meta = routeMeta['/websites'];
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqContent.faqs.map(item => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer
        }
      }))
    };

    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": meta?.title ?? siteConfig.brand,
      "url": meta?.canonical ?? `${siteConfig.domain}/websites`,
      "description": meta?.description,
      "datePublished": siteConfig.publishedAt,
      "dateModified": siteConfig.updatedAt,
      "isPartOf": {
        "@type": "WebSite",
        "name": siteConfig.alternateName,
        "url": `${siteConfig.domain}/`,
        "datePublished": siteConfig.publishedAt,
        "dateModified": siteConfig.updatedAt,
      },
      "about": {
        "@type": "ProfessionalService",
        "name": siteConfig.businessName,
        "url": `${siteConfig.domain}/`,
      },
    };

    return (
        <main id="main-content">
            {meta && (
              <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.robots && <meta name="robots" content={meta.robots} />}
        <link rel="canonical" href={meta.canonical} />
        <meta property="og:url" content={meta.canonical} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta name="twitter:url" content={meta.canonical} />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
      </Head>
            )}
            <Hero />
            <Comparison />
            <HowItWorks />
            <CaseStudy />
            <WebsiteSupportingStudies />
            <Faq />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
            />
            <Contact />
            <StickyMobileCta />
        </main>
    );
};
