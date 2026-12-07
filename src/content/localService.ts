export interface LocalServiceContent {
  heroTagline: string;
  ctaButtonText: string;
  mapHeadingPrefix: string;
  mapBodyTemplate: string;
}

export interface LakeJacksonPageContent {
  heroHeadlineMain: string;
  heroHeadlineHighlight: string;
  heroSubheadline: string;
  heroBody: string;
}

export const localServiceContent: LocalServiceContent = {
  heroTagline: "Universal Dynamic Consulting Services",
  ctaButtonText: "Get Started Today",
  mapHeadingPrefix: "Proudly Serving",
  mapBodyTemplate:
    "We are a local business dedicated to helping entrepreneurs in {county} with local SEO, self-hosted websites, and Texas business setup. Contact us today for a free consultation.",
};

export const lakeJacksonPageContent: LakeJacksonPageContent = {
  heroHeadlineMain: "Web Design & Local SEO in",
  heroHeadlineHighlight: "Lake Jackson, TX",
  heroSubheadline: "Self-hosted sites, local SEO, and Texas setup for 77566.",
  heroBody:
    "Universal Dynamic Consulting Services LLC helps Lake Jackson and Brazoria County businesses with local SEO, self-hosted Google Cloud websites, and Texas SOS / SAM.gov setup when needed. Day-1 ownership, $0 monthly agency fees — serving 77566, Clute, Freeport, Angleton, and nearby cities.",
};
