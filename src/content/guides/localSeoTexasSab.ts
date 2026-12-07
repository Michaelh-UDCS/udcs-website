import type { AuthorityGuideContent } from './authorityGuideTypes';

/** Citation-grade local SEO method for Texas service-area businesses (SAB). */
export const localSeoTexasSabContent: AuthorityGuideContent = {
  badge: 'UDCS local SEO method',
  heading: 'Local SEO for Texas service-area businesses',
  subhead:
    'How Universal Dynamic ranks and measures web design / local SEO work for Lake Jackson and Brazoria County without publishing a storefront address—or manufacturing city doorway pages.',
  answerHeading: 'The short answer',
  answerBody:
    'For a service-area business (SAB), local visibility is won by one verified Google Business Profile with the street address hidden, accurate service areas within roughly two hours of your operating base, consistent Name / phone / city+ZIP across the site and listings, and one substantive local page that answers web design and local SEO intent in crawlable HTML—not a factory of thin city clones.',
  sections: [
    {
      heading: 'Hide the home street; keep verification honest',
      body:
        'Google and Bing both support service-area listings: keep a real operating address on file for verification, select “customers are not served at this address,” and hide the street publicly. Universal Dynamic publishes Lake Jackson, TX 77566 with phone and email—never a residential street—in site copy, JSON-LD, and GBP/Bing Places.',
      bullets: [
        'GBP primary category stays accurate to the business (UDCS: Business management consultant for now; Website designer additional).',
        'Bing Places primary for UDCS Digital work: Web designer.',
        'Do not invent Google Maps / Apple / Bing sameAs URLs until public listing URLs exist.',
      ],
    },
    {
      heading: 'Service areas: accuracy beats inventing twenty cities',
      body:
        'Google allows up to twenty service areas. Fill cities you actually serve—generally within about two hours—matched to on-site areaServed markup. Padding the list with towns you do not serve creates entity noise and policy risk.',
      bullets: [
        'Lake Jackson / 77566 first, then real Brazoria and nearby Houston-metro towns you serve.',
        'Match siteConfig, ProfessionalService schema, and GBP/Bing fields.',
        'Skip thin /services/city-name doorway pages that only swap the city string.',
      ],
    },
    {
      heading: 'One money URL with visible answers',
      body:
        'Universal Dynamic’s geo URL is frozen at /services/lake-jackson-tx. Titles, H1, body, and FAQ must say web design and local SEO in HTML text bots can extract—not only in images or client-only widgets. Mode A SSG prerenders that copy so Google, Bing, and AI search bots see the same facts.',
      steps: [
        'Align title / H1 / meta with the queries GSC already attributes to the URL.',
        'Put service + geography + CTA facts early in visible text.',
        'Add genuine FAQs with matching FAQPage JSON-LD only when answers appear on the page.',
        'Link About, Case Studies, and guides with descriptive anchors—not “click here.”',
      ],
    },
    {
      heading: 'Measure the right surfaces',
      body:
        'Near-me national vanity impressions often attach to GBP UTM twins—not pack wins. Co-primary metrics: GBP Insights, GSC for the lake-jackson URL, Bing Webmaster AI Performance when populated, and live SERP screenshots from 77566.',
      bullets: [
        'Ignore national “SEO near me” as a content brief.',
        'Re-export GSC after title/body changes; watch position and CTR on geo queries.',
        'Keep Search generative AI = Include in Search Console.',
      ],
    },
  ],
  methodologyHeading: 'How this was written',
  methodologyBody:
    'This guide restates Universal Dynamic’s operating method grounded in Google Business Profile service-area help, Google Search helpful-content / spam policies (no doorway / scaled thin pages), and Bing Webmaster Guidelines for entity consistency. It is first-party practice documentation—not a third-party “GEO hack” list.',
  faqs: [
    {
      question: 'Should a home-based Texas agency publish its street address for Maps ranking?',
      answer:
        'No. If customers are not served at that address, hide the street on GBP and Bing Places, keep city + ZIP on the site, and compete on relevance, reviews, and prominence—not a residential pin.',
    },
    {
      question: 'Do you recommend a unique landing page for every nearby city?',
      answer:
        'Only when each page has original, people-first substance. Thin city clones risk doorway and scaled-content abuse. Prefer one deep local URL plus honest areaServed coverage.',
    },
    {
      question: 'Is local SEO different from AI Overview / Copilot citations?',
      answer:
        'Eligibility still starts with classic crawl, index, and helpful content. AI answers ground from those indexes—so SAB honesty, SSG HTML, and measurable local pages are the citation path.',
    },
  ],
  related: [
    { label: 'Lake Jackson web design & local SEO', href: '/services/lake-jackson-tx' },
    { label: 'Mode A SSG + Firebase hosting', href: '/guides/mode-a-ssg-firebase-hosting' },
    { label: 'Google Workspace for startups', href: '/guides/google-workspace-for-startups' },
  ],
  primaryCta: 'Book a local SEO consult',
  primaryHref: '/contact',
  breadcrumbName: 'Local SEO for Texas SABs',
};
