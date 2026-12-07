import {
  addressDisplay,
  emailHref,
  phoneHref,
  siteConfig,
} from "../config/siteConfig";

export interface LocalServiceContent {
  heroTagline: string;
  ctaButtonText: string;
  mapHeadingPrefix: string;
  mapBodyTemplate: string;
}

export interface LakeJacksonFaqItem {
  question: string;
  answer: string;
}

export interface LakeJacksonProofItem {
  client: string;
  location: string;
  blurb: string;
  href: string;
  linkLabel: string;
  /** Optional real ATF screenshot paths (webp + avif) with dimensions for CLS-safe display. */
  screenshot?: {
    webp: string;
    avif: string;
    width: number;
    height: number;
    alt: string;
  };
}

export interface LakeJacksonDepthContent {
  webDesign: {
    badge: string;
    heading: string;
    body: string;
    points: string[];
  };
  localSeo: {
    badge: string;
    heading: string;
    body: string;
    points: string[];
  };
  whoWeServe: {
    badge: string;
    heading: string;
    body: string;
    cities: string[];
  };
  process: {
    badge: string;
    heading: string;
    body: string;
    steps: { title: string; detail: string }[];
  };
  proof: {
    badge: string;
    heading: string;
    body: string;
    items: LakeJacksonProofItem[];
    caseStudiesHref: string;
    caseStudiesLabel: string;
  };
  texasSetup: {
    badge: string;
    heading: string;
    body: string;
  };
  faq: {
    sectionId: string;
    badge: string;
    heading: string;
    items: LakeJacksonFaqItem[];
  };
  nap: {
    sectionId: string;
    badge: string;
    heading: string;
    body: string;
    businessName: string;
    addressLine: string;
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    websiteLabel: string;
    websiteHref: string;
  };
}

export const localServiceContent: LocalServiceContent = {
  heroTagline: "Universal Dynamic Consulting Services",
  ctaButtonText: "Get Started Today",
  mapHeadingPrefix: "Proudly Serving",
  mapBodyTemplate:
    "We are a local business dedicated to helping entrepreneurs in {county} with local SEO, self-hosted websites, and Texas business setup. Contact us today for a free consultation.",
};

export interface LakeJacksonPageContent {
  heroHeadlineMain: string;
  heroHeadlineHighlight: string;
  heroSubheadline: string;
  /** Short ATF copy — keeps the primary CTA above the fold on mobile. */
  heroBody: string;
  /** Longer GEO context shown below the CTA. */
  heroBodyExtended: string;
}

export const lakeJacksonPageContent: LakeJacksonPageContent = {
  heroHeadlineMain: "Web Design & Local SEO in",
  heroHeadlineHighlight: "Lake Jackson, TX",
  heroSubheadline: "Self-hosted sites, local SEO, and Texas setup for 77566.",
  heroBody:
    "Self-hosted Google Cloud websites and local SEO for Lake Jackson and Brazoria County—Day-1 ownership, $0 monthly agency fees.",
  heroBodyExtended:
    "Universal Dynamic Consulting Services LLC helps 77566 owners with on-page local SEO, Google Business Profile alignment, and Texas SOS / SAM.gov setup when needed. Serving Lake Jackson, Clute, Freeport, Angleton, and nearby Brazoria County cities—not a national near-me template.",
};

/** Depth sections for /services/lake-jackson-tx — URL frozen; service-area NAP (no street). */
export const lakeJacksonDepthContent: LakeJacksonDepthContent = {
  webDesign: {
    badge: "Web Design",
    heading: "Websites built for Lake Jackson owners",
    body: "Self-hosted Google Cloud sites for Brazoria County shops, fabricators, and local services—fast loads, Day-1 admin ownership, and $0 monthly agency retainers. We design for how Lake Jackson customers actually search and book: clear offers, mobile-first layouts, and pages that stay editable after handoff.",
    points: [
      "Custom React redesigns launched on Google Firebase with client-owned hosting",
      "Migration off subscription platforms and vendor-locked CMS packages",
      "Google Workspace business email and plain-English owner training",
      "Mobile-first layouts that match how 77566 customers actually search",
      "Core Web Vitals-minded builds (LCP/INP/CLS) so local pages stay fast after launch",
      "Handoff checklist: DNS, admin accounts, and edit walkthroughs on your device",
    ],
  },
  localSeo: {
    badge: "Local SEO",
    heading: "Local SEO & Maps visibility for 77566",
    body: "We align your site, Google Business Profile, and citations so Lake Jackson searches for web design, local SEO, and your trade can find you—not a national near-me wall. Service-area NAP stays city-level (Lake Jackson, TX 77566)—no invented street storefront.",
    points: [
      "On-page titles, service copy, and schema tuned to Lake Jackson / Brazoria intent",
      "Google Business Profile categories, services, and posts that match what you sell",
      "NAP consistency across the site and core local listings",
      "Citation cleanup so Maps and organic reinforce the same Lake Jackson entity",
      "Internal links from home, guides, and the Brazoria County hub into this page",
      "FAQ answers that match real owner questions (cost, ownership, filings optional)",
    ],
  },
  whoWeServe: {
    badge: "Service Area",
    heading: "Who we serve around Lake Jackson",
    body: "Primary focus is Lake Jackson, TX 77566 and nearby Brazoria County cities. County-wide context lives on our Brazoria County hub; this page stays Lake Jackson–specific. We also support Greater Houston businesses that want the same ownership model—without thin doorway pages for every city name.",
    cities: [
      "Lake Jackson",
      "Clute",
      "Freeport",
      "Richwood",
      "Angleton",
      "Brazoria",
      "West Columbia",
      "Sweeny",
      "Surfside Beach",
      "Pearland",
      "Alvin",
      "Bay City",
    ],
  },
  process: {
    badge: "Process",
    heading: "How a Lake Jackson engagement runs",
    body: "Clear steps from first consult to a site and listings you control.",
    steps: [
      {
        title: "Scope the real job",
        detail:
          "Website redesign, local SEO / GBP, Texas setup, or a combined launch—priced around what 77566 owners actually need.",
      },
      {
        title: "Build on your cloud",
        detail:
          "We deploy to Google Cloud / Firebase under your account so you own admin access from Day 1.",
      },
      {
        title: "Local SEO handoff",
        detail:
          "Titles, schema, GBP services, and NAP alignment so Maps and organic match Universal Dynamic’s Lake Jackson footprint.",
      },
      {
        title: "Train and release",
        detail:
          "Plain-English walkthroughs so you edit content without calling an agency for every change.",
      },
    ],
  },
  proof: {
    badge: "Proof",
    heading: "Local launches that stuck",
    body: "Real Brazoria and Texas Gulf Coast work—self-hosted sites, owner training, and local SEO where it mattered.",
    items: [
      {
        client: "The Barbershop by Mike",
        location: "Lake Jackson, TX",
        blurb:
          "Replaced a $400+/mo confined package with a client-owned Google Cloud site, booking, product catalog, and Lake Jackson local SEO / NAP setup—plus owner training on Mike’s own device.",
        href: "https://www.thebarbershopbymike.com/",
        linkLabel: "Visit live site",
        screenshot: {
          webp: "/case-studies/barbershop-desktop.webp",
          avif: "/case-studies/barbershop-desktop.avif",
          width: 1200,
          height: 750,
          alt: "Above-the-fold screenshot of the live The Barbershop by Mike homepage at thebarbershopbymike.com",
        },
      },
      {
        client: "Iron Prairie Fabrication Group LLC",
        location: "Bay City, TX",
        blurb:
          "Texas entity setup through a self-hosted fabrication site with parts catalog, Stripe/ACH checkout, and $0 monthly agency retainers.",
        href: "https://ironprairiefabrication.com/",
        linkLabel: "Visit live site",
        screenshot: {
          webp: "/case-studies/iron-prairie-desktop.webp",
          avif: "/case-studies/iron-prairie-desktop.avif",
          width: 1200,
          height: 750,
          alt: "Above-the-fold screenshot of the live Iron Prairie Fabrication Group LLC homepage at ironprairiefabrication.com",
        },
      },
      {
        client: "Max Press Foundation Repair LLC",
        location: "Clute, TX",
        blurb:
          "Replaced a $500+/mo confined package with a client-owned foundation-repair authority site—inspection CTAs, warning-sign guide, city routes, and Google / Apple / Bing listings linked.",
        href: "https://www.maxpressfoundationrepair.com/",
        linkLabel: "Visit live site",
        screenshot: {
          webp: "/case-studies/max-press-desktop.webp",
          avif: "/case-studies/max-press-desktop.avif",
          width: 1200,
          height: 750,
          alt: "Above-the-fold screenshot of the live Max Press Foundation Repair LLC homepage at maxpressfoundationrepair.com",
        },
      },
      {
        client: "Legacy Notary Public",
        location: "Lake Jackson, TX",
        blurb:
          "Lake Jackson mobile-notary launch with an Instant Fee & Travel Calculator from Buc-ee’s Lake Jackson, Square booking, and client-owned GitHub Pages—$0 monthly agency retainer.",
        href: "https://legacynotarypublic.com/",
        linkLabel: "Visit live site",
        screenshot: {
          webp: "/case-studies/legacy-notary-desktop.webp",
          avif: "/case-studies/legacy-notary-desktop.avif",
          width: 1200,
          height: 750,
          alt: "Above-the-fold screenshot of the live Legacy Notary Public homepage at legacynotarypublic.com",
        },
      },
    ],
    caseStudiesHref: "/case-studies",
    caseStudiesLabel: "See all case studies",
  },
  texasSetup: {
    badge: "Also Available",
    heading: "Texas business setup when you need it",
    body: "SOS filings, IRS EIN, SAM.gov / UEI / CAGE, and WOSB or MBE guidance stay available as supporting services—not the lead story on this page. Most Lake Jackson web design and local SEO clients already have an entity; we add filings only when the launch needs them.",
  },
  faq: {
    sectionId: "lake-jackson-faq",
    badge: "Lake Jackson FAQ",
    heading: "Web design & local SEO questions",
    items: [
      {
        question: "Do you offer website design in Lake Jackson, TX?",
        answer:
          "Yes. Universal Dynamic Consulting Services LLC designs and launches self-hosted Google Cloud websites for Lake Jackson and Brazoria County businesses, with Day-1 ownership and $0 monthly agency fees.",
      },
      {
        question: "Do you provide local SEO for Lake Jackson and 77566?",
        answer:
          "Yes. We handle on-page local SEO, Google Business Profile services and categories, NAP consistency, and citation cleanup so Lake Jackson and 77566 searches can find your business.",
      },
      {
        question: "Are you a local Lake Jackson company or a remote agency?",
        answer:
          "Universal Dynamic Consulting Services LLC is based in Lake Jackson, TX 77566. Phone is (979) 417-6489. We serve Brazoria County first and support nearby Greater Houston clients with the same ownership model.",
      },
      {
        question: "Can I hire you for a website or local SEO without Texas filings?",
        answer:
          "Yes. Most clients only need a self-hosted website and local SEO. Texas SOS, EIN, and SAM.gov are optional add-ons when you are still forming the business or chasing government work.",
      },
      {
        question: "Will I own the website after launch?",
        answer:
          "Yes. We transfer full Google Cloud / Firebase admin access on Day 1. You pay Google for standard hosting traffic—not a monthly agency hosting retainer.",
      },
    ],
  },
  nap: {
    sectionId: "lake-jackson-nap",
    badge: "Contact",
    heading: "Universal Dynamic in Lake Jackson",
    body: "Service-area business serving Lake Jackson and Brazoria County. Use this NAP everywhere listings ask for name, phone, and city.",
    businessName: siteConfig.businessName,
    addressLine: addressDisplay,
    phoneDisplay: siteConfig.phoneDisplay,
    phoneHref,
    email: siteConfig.email,
    emailHref,
    websiteLabel: "universal-dynamic.com",
    websiteHref: `${siteConfig.domain}/`,
  },
};
