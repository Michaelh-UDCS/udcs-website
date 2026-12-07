import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from './ui/Section';
import { lakeJacksonDepthContent } from '../content/localService';

export const LakeJacksonDepth: React.FC = () => {
  const {
    webDesign,
    localSeo,
    whoWeServe,
    process,
    proof,
    texasSetup,
    faq,
    nap,
  } = lakeJacksonDepthContent;

  return (
    <>
      <Section id="web-design" background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{webDesign.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{webDesign.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{webDesign.body}</p>
          <ul className="space-y-3 text-cream/80 text-base font-light">
            {webDesign.points.map((point) => (
              <li key={point} className="sol-check pl-1">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="local-seo">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{localSeo.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{localSeo.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{localSeo.body}</p>
          <ul className="space-y-3 text-cream/80 text-base font-light">
            {localSeo.points.map((point) => (
              <li key={point} className="sol-check pl-1">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="who-we-serve" background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{whoWeServe.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{whoWeServe.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{whoWeServe.body}</p>
          <p className="text-cream/80 text-base font-light leading-relaxed mb-6">
            {whoWeServe.cities.join(' · ')}
          </p>
          <p className="text-cream/75 text-sm font-light">
            County-wide context:{' '}
            <Link
              to="/services/brazoria-county-tx"
              className="text-gold underline hover:text-gold/80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Brazoria County web design &amp; local SEO
            </Link>
          </p>
        </div>
      </Section>

      <Section id="process">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{process.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{process.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-10">{process.body}</p>
          <ol className="space-y-8">
            {process.steps.map((step, index) => (
              <li key={step.title} className="border-l border-gold/30 pl-6">
                <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">
                  Step {index + 1}
                </p>
                <h3 className="font-display text-2xl text-cream mb-2">{step.title}</h3>
                <p className="text-cream/70 font-light leading-relaxed">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="proof" background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{proof.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{proof.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-10">{proof.body}</p>
          <div className="space-y-10">
            {proof.items.map((item) => (
              <article key={item.client} className="border-t border-gold/15 pt-8">
                {item.screenshot && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-5 border border-gold/20 overflow-hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    aria-label={`${item.linkLabel}: ${item.client}`}
                  >
                    <picture>
                      <source srcSet={item.screenshot.avif} type="image/avif" />
                      <source srcSet={item.screenshot.webp} type="image/webp" />
                      <img
                        src={item.screenshot.webp}
                        alt={item.screenshot.alt}
                        width={item.screenshot.width}
                        height={item.screenshot.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto aspect-[8/5] object-cover object-top"
                      />
                    </picture>
                  </a>
                )}
                <h3 className="font-display text-2xl text-cream mb-1">{item.client}</h3>
                <p className="text-gold text-sm tracking-wide mb-4">{item.location}</p>
                <p className="text-cream/70 font-light leading-relaxed mb-4">{item.blurb}</p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4 decoration-gold/40 hover:text-cream transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  {item.linkLabel}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-10">
            <Link
              to={proof.caseStudiesHref}
              className="text-gold underline underline-offset-4 decoration-gold/40 hover:text-cream transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {proof.caseStudiesLabel}
            </Link>
          </p>
        </div>
      </Section>

      <Section id="texas-setup">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{texasSetup.badge}</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-cream mb-6">{texasSetup.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed">{texasSetup.body}</p>
        </div>
      </Section>

      <Section id={faq.sectionId} background="darker">
        <div className="reveal-on-scroll max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{faq.badge}</p>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-cream">{faq.heading}</h2>
          </div>
          <div className="space-y-4">
            {faq.items.map((item) => (
              <details key={item.question} className="ud-faq group">
                <summary className="faq-summary w-full min-h-11 px-6 py-5 text-left flex justify-between items-center cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/50">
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
        </div>
      </Section>

      <Section id={nap.sectionId}>
        <div className="reveal-on-scroll max-w-3xl mx-auto text-center">
          <p className="text-gold font-bold tracking-widest uppercase text-sm mb-2">{nap.badge}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-cream mb-6">{nap.heading}</h2>
          <p className="text-cream/70 text-lg font-light leading-relaxed mb-8">{nap.body}</p>
          <address className="not-italic text-cream/80 font-light leading-relaxed space-y-2">
            <p className="text-cream font-medium font-display text-xl tracking-wide">{nap.businessName}</p>
            <p>{nap.addressLine}</p>
            <p>
              Phone:{' '}
              <a
                href={nap.phoneHref}
                className="text-gold underline hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {nap.phoneDisplay}
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                href={nap.emailHref}
                className="text-gold underline hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {nap.email}
              </a>
            </p>
            <p>
              Web:{' '}
              <a
                href={nap.websiteHref}
                className="text-gold underline hover:text-cream transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {nap.websiteLabel}
              </a>
            </p>
          </address>
        </div>
      </Section>
    </>
  );
};
