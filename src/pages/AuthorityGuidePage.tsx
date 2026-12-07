import React from 'react';
import { Head } from 'vite-react-ssg';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { routeMeta } from '../seo';
import { BreadcrumbNav } from '../components/BreadcrumbNav';
import { ogImageAbsolute, siteConfig } from '../config/siteConfig';
import type { AuthorityGuideContent } from '../content/guides/authorityGuideTypes';

const primaryCtaClass =
  'group inline-flex items-center justify-center gap-3 min-h-11 px-10 py-4 bg-transparent border border-gold text-gold font-bold tracking-[0.2em] uppercase text-xs overflow-hidden transition-colors duration-300 hover:text-charcoal-950 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-950';

interface AuthorityGuidePageProps {
  path: string;
  content: AuthorityGuideContent;
}

export const AuthorityGuidePage: React.FC<AuthorityGuidePageProps> = ({ path, content: c }) => {
  const meta = routeMeta[path];
  if (!meta) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.heading,
    description: meta.description,
    image: ogImageAbsolute,
    datePublished: siteConfig.publishedAt,
    dateModified: siteConfig.updatedAt,
    author: {
      '@type': 'Person',
      name: siteConfig.owner.name,
      jobTitle: siteConfig.owner.jobTitle,
      url: `${siteConfig.domain}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.businessName,
      url: siteConfig.domain,
      logo: {
        '@type': 'ImageObject',
        url: ogImageAbsolute,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': meta.canonical,
    },
  };

  return (
    <main id="main-content" className="min-h-screen bg-charcoal-950 text-cream pt-32 pb-24">
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        {meta.robots && <meta name="robots" content={meta.robots} />}
        <link rel="canonical" href={meta.canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={meta.canonical} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={ogImageAbsolute} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={meta.canonical} />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={ogImageAbsolute} />
      </Head>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <BreadcrumbNav
          className="mb-10"
          currentHref={meta.canonical}
          items={[
            // No /guides index — keep label in the nav only; schema omits crumbs without href.
            { name: 'Guides' },
            { name: c.breadcrumbName, href: path },
          ]}
        />

        <header className="text-center mb-16 md:mb-20">
          <p className="inline-block py-1.5 px-6 border border-gold/30 bg-navy/30 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-6">
            {c.badge}
          </p>
          <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-white mb-6">
            {c.heading}
          </h1>
          <p className="text-cream/80 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-10">
            {c.subhead}
          </p>
          <Link to={c.primaryHref} className={primaryCtaClass}>
            <span className="relative z-10 flex items-center gap-3">
              {c.primaryCta}
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <span
              className="absolute inset-0 bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"
              aria-hidden="true"
            />
          </Link>
        </header>

        <section className="mb-16 md:mb-20 border border-gold/10 border-t-2 border-t-gold/40 bg-navy/20 p-8 md:p-12">
          <h2 className="font-display font-medium text-2xl md:text-3xl text-white mb-4">
            {c.answerHeading}
          </h2>
          <p className="text-cream/80 text-lg font-light leading-relaxed max-w-3xl">
            {c.answerBody}
          </p>
        </section>

        {c.sections.map((section) => (
          <section key={section.heading} className="mb-16 md:mb-20">
            <h2 className="font-display font-medium text-2xl md:text-3xl text-white mb-4">
              {section.heading}
            </h2>
            <p className="text-cream/80 text-lg font-light leading-relaxed mb-6 max-w-3xl">
              {section.body}
            </p>
            {section.bullets && (
              <ul className="space-y-3 text-cream/80 font-light leading-relaxed max-w-3xl">
                {section.bullets.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-gold shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.steps && (
              <ol className="list-decimal list-inside space-y-3 text-cream/80 font-light leading-relaxed max-w-3xl">
                {section.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            )}
          </section>
        ))}

        <section className="mb-16 md:mb-20 border-l-2 border-gold/50 pl-5 md:pl-8">
          <h2 className="font-display font-medium text-2xl md:text-3xl text-white mb-4">
            {c.methodologyHeading}
          </h2>
          <p className="text-cream/80 text-base font-light leading-relaxed max-w-3xl">
            {c.methodologyBody}
          </p>
        </section>

        <section className="mb-16 md:mb-20">
          <h2 className="font-display font-medium text-2xl md:text-3xl text-white mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-4 max-w-3xl">
            {c.faqs.map((item) => (
              <details key={item.question} className="ud-faq group border border-gold/15 bg-navy/15">
                <summary className="faq-summary w-full px-6 py-5 text-left flex justify-between items-center cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/50 min-h-11">
                  <span className="font-display font-medium text-lg text-cream pr-8 group-hover:text-gold transition-colors">
                    {item.question}
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-0 text-cream/70 font-light leading-relaxed border-t border-gold/10 mt-2">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-display font-medium text-xl text-white mb-4">Related</h2>
          <ul className="flex flex-col sm:flex-row flex-wrap gap-4 text-sm">
            {c.related.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="inline-flex items-center min-h-11 text-gold underline underline-offset-4 hover:text-gold/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="text-center pt-8 border-t border-gold/15">
          <Link to={c.primaryHref} className={primaryCtaClass}>
            <span className="relative z-10 flex items-center gap-3">
              {c.primaryCta}
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
            <span
              className="absolute inset-0 bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </main>
  );
};
