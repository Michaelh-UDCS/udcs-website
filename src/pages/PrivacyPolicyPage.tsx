import React from 'react';
import { Head } from 'vite-react-ssg';
import { Link } from 'react-router-dom';
import { routeMeta } from '../seo';
import { BreadcrumbNav } from '../components/BreadcrumbNav';

export const PrivacyPolicyPage: React.FC = () => {
  const meta = routeMeta['/privacy-policy'];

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
      </Head>

      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <BreadcrumbNav
          className="mb-10"
          currentHref={meta.canonical}
          items={[{ name: 'Privacy Policy', href: '/privacy-policy' }]}
        />
        <article>
          <header className="mb-12">
            <span className="inline-block py-1.5 px-6 border border-gold/30 bg-navy/30 text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-6">
              Legal
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-5xl text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-cream/70 text-sm font-light">Last updated: December 2026</p>
          </header>

          <div className="prose-style space-y-10 text-cream/85 font-light leading-relaxed">

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">1. Information We Collect</h2>
              <p>
                When you submit the contact form on our website, we collect your name, email address,
                phone (if provided), and the content of your message. We do not collect payment
                information through this website. We do not use behavioral advertising or remarketing pixels.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">2. How We Use Your Information</h2>
              <p>
                Information you provide is used solely to respond to your inquiry and provide
                the consulting services you requested. We do not sell, rent, or share your
                personal information with third parties for marketing purposes. Aggregated,
                anonymized traffic data from Google Analytics 4 helps us improve site performance
                and content—not to sell ads against your identity.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">3. Third-Party Services</h2>
              <p>This website is built with and relies on the following third-party services:</p>
              <ul className="list-disc list-inside mt-3 space-y-2 text-cream/80 text-sm">
                <li><strong className="text-cream">Google Firebase Hosting</strong> — serves this website. Subject to Google's Privacy Policy.</li>
                <li><strong className="text-cream">Google Analytics 4</strong> — measures page views and engagement after you interact with the site (or after a delay for non-interactive visits). Subject to <a href="https://policies.google.com/privacy" className="text-gold underline hover:text-gold/80" rel="noopener noreferrer" target="_blank">Google's Privacy Policy</a>.</li>
                <li><strong className="text-cream">Self-Hosted Typography</strong> — all font files are served locally from our origin server with zero third-party font tracking.</li>
                <li><strong className="text-cream">FormSubmit.co</strong> — acts as a form processor: it receives the fields you submit (name, email, phone if provided, message, and optional project details) and emails them to us. Delivery uses FormSubmit’s infrastructure; retention and subprocessors are governed by <a href="https://formsubmit.co/privacy.pdf" className="text-gold underline hover:text-gold/80" rel="noopener noreferrer" target="_blank">FormSubmit’s privacy policy</a>. We keep inquiry copies in our inbox only as long as needed to respond. A built-in FormSubmit captcha and honeypot help reduce spam.</li>
                <li><strong className="text-cream">Search &amp; AI citation crawlers</strong> — our robots.txt allows search/citation bots (Googlebot, Bingbot, Claude-SearchBot, Claude-User, OAI-SearchBot, ChatGPT-User, PerplexityBot, DuckDuckBot, Applebot, Bravebot) and disallows training-oriented crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent, and related dataset bots).</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">4. Cookies &amp; Similar Technologies</h2>
              <p>
                Google Analytics 4 may set first-party cookies (for example <code className="text-cream/90">_ga</code>)
                to distinguish sessions and measure traffic. Google Firebase Hosting may set
                technical cookies necessary for CDN performance and security. We do not run
                third-party advertising cookies or sell audience data.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">5. Data Security</h2>
              <p>
                This site is served over HTTPS with TLS encryption. Contact form submissions
                are delivered via FormSubmit.co's encrypted delivery pipeline. We retain
                inquiry emails only as long as necessary to respond to your request.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">6. Your Rights</h2>
              <p>
                You may request deletion of any personal information you have submitted to us
                by contacting us directly at the email below. We will respond within 30 days.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-xl text-cream mb-3">7. Contact Us</h2>
              <p>
                For privacy-related questions or requests, contact us at:{' '}
                <a
                  href="mailto:michael@universal-dynamic.com"
                  className="text-gold underline hover:text-gold/80 transition-colors focus-visible:ring-1 focus-visible:ring-gold focus-visible:outline-none"
                >
                  michael@universal-dynamic.com
                </a>
              </p>
            </section>

          </div>

          <div className="mt-12 pt-8 border-t border-gold/10">
            <Link
              to="/"
              className="text-gold underline hover:text-gold/80 transition-colors text-xs uppercase tracking-widest font-bold focus-visible:ring-1 focus-visible:ring-gold focus-visible:outline-none"
            >
              ← Back to Home
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
};
