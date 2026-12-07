import React from 'react';
import { Head } from 'vite-react-ssg';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin } from 'lucide-react';
import { routeMeta } from '../seo';
import { aboutContent } from '../content/about';
import { BreadcrumbNav } from '../components/BreadcrumbNav';
import { siteConfig } from '../config/siteConfig';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.owner.name,
  jobTitle: siteConfig.owner.jobTitle,
  worksFor: {
    '@type': 'Organization',
    name: siteConfig.businessName,
  },
  description:
    'More than 25 years in industrial fabrication — from master shop fabricator and welder through shop coordination, scheduling, expediting, and estimating. Sales Manager and Project Manager; founder of Universal Dynamic Consulting Services LLC in Lake Jackson, TX.',
  url: 'https://universal-dynamic.com/about',
  sameAs: [siteConfig.social.linkedin],
};

export const AboutPage: React.FC = () => {
  const meta = routeMeta['/about'];
  const {
    badge,
    heading,
    subhead,
    missionBadge,
    missionBody,
    founderBadge,
    founderName,
    founderTitle,
    founderBio,
    valuesBadge,
    values,
    ctaLead,
    ctaText,
    ctaHref,
  } = aboutContent;

  return (
    <main id="main-content" className="min-h-screen bg-charcoal-950 text-cream pt-32 pb-24">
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
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      </Head>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <BreadcrumbNav
          className="mb-10"
          currentHref={meta.canonical}
          items={[{ name: 'About', href: '/about' }]}
        />

        {/* Hero */}
        <div className="text-center mb-20">
          <span className="inline-block py-1.5 px-6 border border-gold/30 bg-navy/30 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-6">
            {badge}
          </span>
          <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight text-white mb-6">
            {heading}
          </h1>
          <p className="text-cream/70 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            {subhead}
          </p>
          <p className="text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed mt-4">
            Serving Brazoria County with{' '}
            <Link
              to="/services/lake-jackson-tx"
              className="text-gold hover:text-cream underline underline-offset-4 decoration-gold/40 transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Lake Jackson web design &amp; local SEO
            </Link>
            .
          </p>
        </div>

        {/* Mission */}
        <section className="mb-20 border border-gold/10 bg-navy/20 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-gold/50 to-transparent" />
          <h2 className="text-gold font-bold tracking-widest uppercase text-sm mb-4">
            {missionBadge}
          </h2>
          <p className="text-cream/80 text-lg md:text-xl font-light leading-relaxed max-w-3xl">
            {missionBody}
          </p>
        </section>

        {/* Founder */}
        <section className="mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase text-sm mb-8">
            {founderBadge}
          </h2>
          <article className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-2 flex justify-center md:justify-start">
              <div className="w-16 h-16 border border-gold/30 bg-navy/40 flex items-center justify-center">
                <span className="font-display font-bold text-2xl text-gold">MH</span>
              </div>
            </div>
            <div className="md:col-span-10">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h3 className="font-display font-bold text-2xl text-cream">
                  {founderName}
                </h3>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Michael Huerta on LinkedIn"
                  className="inline-flex items-center justify-center min-w-11 min-h-11 text-cream/80 hover:text-gold transition-colors duration-300 focus-visible:ring-1 focus-visible:ring-gold focus-visible:outline-none"
                >
                  <Linkedin size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
              <p className="text-gold text-xs font-bold uppercase tracking-widest mb-6">
                {founderTitle}
              </p>
              <p className="text-cream/75 text-lg font-light leading-relaxed">
                {founderBio}
              </p>
            </div>
          </article>
        </section>

        {/* Values */}
        <section className="mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase text-sm mb-8">
            {valuesBadge}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="reveal-on-scroll border border-gold/10 bg-navy/20 p-6 group hover:border-gold/30 transition-colors duration-300"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <v.icon className="w-6 h-6 text-gold mb-4" strokeWidth={1} aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-cream mb-2">{v.title}</h3>
                <p className="text-cream/70 text-sm font-light leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="reveal-on-scroll text-center">
          <p className="text-cream/70 mb-6 font-light">
            {ctaLead}
          </p>
          <Link
            to={ctaHref}
            className="group inline-flex items-center gap-3 px-10 py-4 bg-transparent border border-gold text-gold font-bold tracking-[0.2em] uppercase text-xs overflow-hidden transition-all duration-500 hover:text-charcoal-950 relative"
          >
            <span className="relative z-10 flex items-center gap-3">
              {ctaText}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="absolute inset-0 bg-gold transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
          </Link>
        </div>

      </div>
    </main>
  );
};
