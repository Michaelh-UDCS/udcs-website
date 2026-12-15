export interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
}

export const routeMeta: Record<string, RouteMeta> = {
  '/': {
    title: 'Cloud Web Design, Local SEO & Texas Business Setup | Universal Dynamic',
    description: 'High-speed Google Cloud websites with $0 monthly fees, Texas business setup and SAM.gov, plus local SEO for Lake Jackson, Angleton, and Freeport, TX.',
    canonical: 'https://universal-dynamic.com/',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/about': {
    title: 'About Universal Dynamic | Texas Business & Web Consulting',
    description:
      'Meet Michael Huerta, founder of Universal Dynamic in Lake Jackson, TX—25+ years in fabrication, now shipping client-owned web design and local SEO.',
    canonical: 'https://universal-dynamic.com/about',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/case-studies': {
    title: 'Case Studies | Client-Owned Cloud Websites | Universal Dynamic',
    description:
      'Real Universal Dynamic launches—Iron Prairie, The Barbershop by Mike, Max Press, Legacy Notary—owner-controlled Texas sites with Day-1 ownership.',
    canonical: 'https://universal-dynamic.com/case-studies',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/contact': {
    title: 'Contact Universal Dynamic | Free Consult Lake Jackson',
    description:
      'Free consult on web design, local SEO, or Texas setup for Lake Jackson and Brazoria County. Self-hosted Google Cloud sites with Day-1 ownership.',
    canonical: 'https://universal-dynamic.com/contact',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Universal Dynamic Consulting Services LLC',
    description: 'Privacy policy for Universal Dynamic Consulting Services LLC. Learn how we collect, protect, and manage your data with complete transparency and security.',
    canonical: 'https://universal-dynamic.com/privacy-policy',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Universal Dynamic Consulting Services LLC',
    description: 'Official terms of service for Universal Dynamic Consulting Services LLC governing the use of our website, Google Cloud web design, and business services.',
    canonical: 'https://universal-dynamic.com/terms-of-service',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/family-worship-assistant': {
    title: 'Family Worship Assistant | Universal Dynamic',
    description: 'Family Worship that\'s Meaningful & Fun. Plan evenings that draw your family closer to Jehovah and keep everyone engaged.',
    canonical: 'https://universal-dynamic.com/family-worship-assistant',
    robots: 'noindex, nofollow',
  },
  '/services/lake-jackson-tx': {
    title: 'Web Design & Local SEO in Lake Jackson, TX | 77566 | Universal Dynamic',
    description:
      'Self-hosted websites, local SEO, and Texas business setup for Lake Jackson and Brazoria County. Day-1 ownership, $0 monthly agency fees. Serving 77566 and nearby cities.',
    canonical: 'https://universal-dynamic.com/services/lake-jackson-tx',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/services/brazoria-county-tx': {
    title: 'Web Design & Local SEO in Brazoria County, TX | Universal Dynamic',
    description:
      'County-wide web design and local SEO from Lake Jackson, TX. Honest Brazoria coverage—no thin city doorways—plus Day-1 site ownership.',
    canonical: 'https://universal-dynamic.com/services/brazoria-county-tx',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/guides/google-workspace-for-startups': {
    title: 'Google Workspace for Startups | Universal Dynamic',
    description: 'How Texas startups use Google Workspace for professional email, Drive, and Meet—plus when to self-serve vs get done-for-you setup from Universal Dynamic.',
    canonical: 'https://universal-dynamic.com/guides/google-workspace-for-startups',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/guides/local-seo-texas-service-area': {
    title: 'Local SEO for Texas Service-Area Businesses | Universal Dynamic',
    description:
      'UDCS method for Texas SAB local SEO: hide street address, accurate service areas, one deep Lake Jackson page, and measurement that ignores national near-me vanity.',
    canonical: 'https://universal-dynamic.com/guides/local-seo-texas-service-area',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/guides/mode-a-ssg-firebase-hosting': {
    title: 'Mode A SSG on Firebase Hosting Classic | Universal Dynamic',
    description:
      'Why Universal Dynamic ships zero-hydration SSG marketing sites on Firebase Hosting Classic for SEO, Core Web Vitals, security headers, and AI crawler access.',
    canonical: 'https://universal-dynamic.com/guides/mode-a-ssg-firebase-hosting',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  },
  '/thank-you': {
    title: 'Inquiry Received | Universal Dynamic Consulting Services LLC',
    description: 'Thank you for contacting Universal Dynamic Consulting Services LLC. We received your inquiry and will review your project details shortly.',
    canonical: 'https://universal-dynamic.com/thank-you',
    robots: 'noindex, nofollow',
  },
  '/apps': {
    title: 'ChemFab Apps | Universal Dynamic (internal)',
    description: 'Internal ChemFab screen and app links for Tommy and ChemFab — not a public portfolio.',
    canonical: 'https://universal-dynamic.com/apps',
    robots: 'noindex, nofollow',
  },
  '/404': {
    title: '404 - Page Not Found | Universal Dynamic Consulting Services LLC',
    description: 'The page you are looking for does not exist on this server.',
    canonical: 'https://universal-dynamic.com/404',
    robots: 'noindex, nofollow',
  }
};

