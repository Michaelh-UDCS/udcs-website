export interface HeroContent {
  badge: string;
  titleMain: string;
  titleGradient: string;
  titleSub: string;
  description: string;
  featurePills: string[];
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
}

export const heroContent: HeroContent = {
  badge: "Universal Dynamic Consulting Services LLC",
  // Lead with craft searchers type; ownership stays the proof line under the H1.
  titleMain: "Web Design & Local SEO",
  titleGradient: "for Lake Jackson, TX",
  titleSub: "100% owned cloud websites. Zero monthly agency fees.",
  description:
    "Self-hosted Google Cloud websites with local SEO for Lake Jackson, Brazoria County, and Greater Houston—plus Texas SOS filings, IRS EIN, and SAM.gov when you need them.",
  featurePills: [
    "Web Design + Local SEO",
    "100% Key Transfer Day 1",
    "~$0/mo Base Hosting",
  ],
  primaryCtaText: "Get Started Today",
  primaryCtaHref: "#contact",
  secondaryCtaText: "See How It Works",
  secondaryCtaHref: "#how-it-works",
};
