import { siteConfig } from '../config/siteConfig';

/** County hub — unique Brazoria County framing; city detail stays on /services/lake-jackson-tx. */
export const brazoriaCountyContent = {
  heroHeadlineMain: 'Web Design & Local SEO across',
  heroHeadlineHighlight: 'Brazoria County, TX',
  heroSubheadline: 'County-wide ownership model. Lake Jackson base.',
  heroBody:
    'Self-hosted Google Cloud websites and local SEO for Brazoria County owners—Day-1 ownership, $0 monthly agency fees.',
  heroBodyExtended:
    'Universal Dynamic Consulting Services LLC is based in Lake Jackson (77566) and works with shops, fabricators, and local services across Brazoria County’s chemical corridor, ports, and coastal towns. County context lives here; Lake Jackson–specific web design and local SEO depth lives on our dedicated service page.',
  countyStory: {
    badge: 'Brazoria County',
    heading: 'Why county context matters for local search',
    body: 'Brazoria County searches mix industrial, retail, and coastal intent—Freeport and the port complex, Angleton as the county seat, Clute and Richwood beside Lake Jackson, and West Columbia / Sweeny along the western towns. Generic “near me” agency copy that lists twenty cities without county specifics does not help owners or search engines. We publish one honest county hub and one deep Lake Jackson page instead of thin doorway URLs.',
    points: [
      'Service-area NAP: Lake Jackson, TX 77566 + (979) 417-6489 — no invented storefront street',
      'Primary city landing stays /services/lake-jackson-tx with web design, local SEO, FAQ, and proof',
      'This hub explains county coverage and links inward — it is not a duplicate city template',
      'Greater Houston support uses the same ownership model without pretending every suburb is a storefront',
    ],
  },
  corridors: {
    badge: 'Local corridors',
    heading: 'Where Brazoria County owners actually operate',
    items: [
      {
        title: 'Brazosport / Lake Jackson core',
        detail:
          'Lake Jackson, Clute, Richwood, and Freeport form the densest retail and service cluster we serve day to day. Local SEO and site work usually starts here.',
      },
      {
        title: 'County seat & inland towns',
        detail:
          'Angleton, Brazoria, West Columbia, and Sweeny need the same ownership model—clear offers, Maps-ready NAP, and sites owners can edit after handoff.',
      },
      {
        title: 'Coastal & industrial edge',
        detail:
          'Surfside Beach and the Freeport industrial / port corridor reward fast, mobile-first sites and accurate GBP categories more than national template pages.',
      },
    ],
  },
  offer: {
    badge: 'What we deliver',
    heading: 'County-wide delivery, Lake Jackson depth',
    body: 'Every engagement still transfers Google Cloud / Firebase admin on Day 1. Filings and SAM.gov stay optional add-ons when a launch needs them.',
    points: [
      'Self-hosted website redesign or launch on your Google Cloud project',
      'Local SEO: on-page, GBP services/categories, citation cleanup',
      'Optional Texas SOS / EIN / SAM.gov when you are still forming the entity',
      'Owner training so you are not calling an agency for every copy change',
    ],
  },
  cta: {
    lakeJacksonLabel: 'Lake Jackson web design & local SEO',
    lakeJacksonHref: '/services/lake-jackson-tx',
    contactLabel: 'Schedule a consultation',
    contactHref: '/contact',
  },
  faq: {
    sectionId: 'brazoria-county-faq',
    badge: 'Brazoria FAQ',
    heading: 'County service questions',
    items: [
      {
        question: 'Do you serve all of Brazoria County or only Lake Jackson?',
        answer:
          'We are based in Lake Jackson, TX 77566 and primarily serve Brazoria County cities including Clute, Freeport, Richwood, Angleton, and nearby towns. Lake Jackson–specific depth lives at /services/lake-jackson-tx; this page covers county context.',
      },
      {
        question: 'Will you publish a separate thin page for every Brazoria city?',
        answer:
          'No. We only publish landers with real unique content. City laundry-list doorways hurt trust and crawl quality. Use this hub plus the Lake Jackson service page.',
      },
      {
        question: 'Is Universal Dynamic a service-area business?',
        answer: `Yes. Public NAP is ${siteConfig.businessName}, Lake Jackson, TX 77566, ${siteConfig.phoneDisplay}. We do not publish a home street address on the website or in schema.`,
      },
    ],
  },
};
