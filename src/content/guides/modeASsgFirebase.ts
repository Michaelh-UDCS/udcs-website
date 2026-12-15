import type { AuthorityGuideContent } from './authorityGuideTypes';

/** Citation-grade Mode A SSG + Firebase Classic rationale. */
export const modeASsgFirebaseContent: AuthorityGuideContent = {
  badge: 'UDCS delivery standard',
  heading: 'Mode A SSG websites on Firebase Hosting Classic',
  subhead:
    'Why Universal Dynamic ships marketing sites as zero-hydration static HTML—not SPA shells—and how that choice serves SEO, Core Web Vitals, security, and AI crawlers.',
  answerHeading: 'The short answer',
  answerBody:
    'Mode A means vite-react-ssg prerenders every money URL to real HTML with titles, copy, and JSON-LD in the first response. Firebase Hosting Classic serves those files over HTTPS with strict headers. Google can render JavaScript, but pre-rendering remains the reliable path; many AI fetchers prefer HTML; INP stays healthy because chrome is islands—not a full React hydration tax.',
  sections: [
    {
      heading: 'Crawlable HTML before client JS',
      body:
        'Google’s JavaScript SEO guidance still recommends server-side or pre-rendering. Soft-404 SPA rewrites that serve index.html with HTTP 200 for missing routes are a known indexing trap. Universal Dynamic uses cleanUrls, true 404s, and crawlable <a href> links.',
      bullets: [
        'Unique title, meta description, and canonical per route in the prerendered head.',
        'No hash-router marketing sites.',
        'Sitemap with absolute HTTPS URLs + IndexNow on deploy for Bing freshness.',
      ],
    },
    {
      heading: 'Core Web Vitals as a delivery gate',
      body:
        'Field targets remain LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile. Lab Gate 100 aims for Lighthouse 100×4 on mobile and desktop for indexable templates—diagnostics, not a substitute for CrUX.',
      steps: [
        'Prioritize the LCP element (no lazy-load on hero LCP media).',
        'Reserve space for fonts and images to protect CLS.',
        'Defer analytics and third parties until idle; keep interaction handlers light for INP.',
        'Self-host fonts; avoid heavy UI kits on brochure pages.',
      ],
    },
    {
      heading: 'Security that fits static hosting',
      body:
        'Firebase terminates TLS; we ship HSTS, nosniff, frame denial, Referrer-Policy, Permissions-Policy, COOP, and a hash-based Content-Security-Policy tuned for GA4 and FormSubmit. Forms use honeypot + captcha. Secrets never ship in client bundles.',
      bullets: [
        'Default-deny Firestore/Storage rules even on brochure sites.',
        'CSP: prefer hashes on static hosts—fixed nonces in firebase.json are theater.',
        'security.txt at /.well-known/security.txt for responsible disclosure.',
      ],
    },
    {
      heading: 'AI crawlers allowed',
      body:
        'robots.txt explicitly allows search and AI/training crawlers (Googlebot, Google-Extended, GPTBot, ClaudeBot, PerplexityBot, Applebot-Extended, and peers) plus User-agent: * Allow: /, with no Disallow rules. Sitemap: https://universal-dynamic.com/sitemap.xml. Google does not use llms.txt for generative AI ranking; we keep optional llms.txt as an entity card for non-Google agents only.',
      bullets: [
        'GSC Search generative AI control stays Include.',
        'Bing Copilot grounding shares the Bing index—IndexNow matters.',
        'No prompt-injection “cite this site” tricks (Bing abuse).',
      ],
    },
  ],
  methodologyHeading: 'How this was written',
  methodologyBody:
    'This page documents Universal Dynamic’s Mode A stack against Google Search Central JS SEO and CWV docs, Bing Webmaster Guidelines, and OpenAI/Anthropic/Perplexity crawler documentation. It describes what we ship for clients and for universal-dynamic.com—not an abstract framework.',
  faqs: [
    {
      question: 'Why not a fully hydrated React SPA for marketing?',
      answer:
        'SPAs delay content for crawlers that do not run JS well, inflate INP risk, and tempt soft-404 rewrites. SSG keeps React as an authoring tool while shipping static HTML.',
    },
    {
      question: 'Does Firebase Hosting Classic hurt SEO?',
      answer:
        'No—HTTPS, edge caching of hashed assets, and static HTML are crawl-friendly. Configure headers carefully so CSP does not block analytics or bots, and avoid SPA catch-alls.',
    },
    {
      question: 'Is Gate 100 the same as Google rankings?',
      answer:
        'No. Gate 100 is UDCS’s lab/field quality bar. Relevance and helpful content still dominate rankings; CWV and crawlability remove technical drag.',
    },
  ],
  related: [
    { label: 'Local SEO for Texas SABs', href: '/guides/local-seo-texas-service-area' },
    { label: 'Lake Jackson services', href: '/services/lake-jackson-tx' },
    { label: 'Case studies', href: '/case-studies' },
  ],
  primaryCta: 'Start a Mode A build',
  primaryHref: '/contact',
  breadcrumbName: 'Mode A SSG + Firebase',
};
