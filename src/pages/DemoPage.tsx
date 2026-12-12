import React from 'react';
import { Head } from 'vite-react-ssg';
import { routeMeta } from '../seo';
import { DemoNav } from '../demo/components/DemoNav';
import { DemoHero } from '../demo/components/DemoHero';
import { PathSplit } from '../demo/components/PathSplit';
import { WorkflowSuite } from '../demo/components/WorkflowSuite';
import { Ownership } from '../demo/components/Ownership';
import { Comparison } from '../components/Comparison';
import { SmallBusinessStrip } from '../demo/components/SmallBusinessStrip';
import { DemoCaseStudies } from '../demo/components/DemoCaseStudies';
import { ScopingForm } from '../demo/components/ScopingForm';
import { StickyMobileCta } from '../components/StickyMobileCta';
import { Footer } from '../components/Footer';
import { siteConfig } from '../config/siteConfig';

export const DemoPage: React.FC = () => {
  const meta = routeMeta['/ops-systems'];

  const webPageSchema = meta
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: meta.title,
        url: meta.canonical,
        description: meta.description,
        datePublished: siteConfig.publishedAt,
        dateModified: siteConfig.updatedAt,
        isPartOf: {
          '@type': 'WebSite',
          name: siteConfig.alternateName,
          url: `${siteConfig.domain}/`,
          datePublished: siteConfig.publishedAt,
          dateModified: siteConfig.updatedAt,
        },
        about: {
          '@type': 'ProfessionalService',
          name: siteConfig.businessName,
          url: `${siteConfig.domain}/`,
        },
      }
    : null;

  return (
    <div className="ud-demo min-h-screen bg-charcoal-950 text-cream font-sans selection:bg-gold/30 selection:text-gold overflow-x-hidden">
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

      <a href="#demo-main" className="skip-to-content">
        Skip to content
      </a>

      <DemoNav />

      <main id="demo-main">
        <DemoHero />
        <PathSplit />
        <WorkflowSuite />
        <Ownership />
        <Comparison />
        <SmallBusinessStrip />
        <DemoCaseStudies />
        <ScopingForm />
        <StickyMobileCta />
      </main>
      {webPageSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />
      )}

      <Footer />
    </div>
  );
};
