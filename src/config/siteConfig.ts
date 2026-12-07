/**
 * Single source of truth for NAP, brand, schema, and site constants.
 * Archetype A — local TX consulting + cloud web hybrid.
 */

export type SiteMode = "A";

/** Service-area business — no street address published. */
export interface SiteAddress {
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: "US";
}

export interface SiteOwner {
  name: string;
  jobTitle: string;
}

export interface SiteColors {
  charcoal: string;
  gold: string;
  cream: string;
  navy: string;
}

export interface SiteAnalytics {
  /** Empty until a real GA4 measurement ID is provided. */
  ga4MeasurementId: string;
}

/** Public referral destinations — promo codes stay off-site (1:1 handout only). */
export interface SiteReferrals {
  /** Google Workspace Referral Program Custom URL (UDCS SoT). */
  googleWorkspaceUrl: string;
}

export interface SiteSocial {
  linkedin: string;
  twitter: string;
  facebook: string;
  youtube: string;
}

export interface SiteConfig {
  mode: SiteMode;
  businessName: string;
  alternateName: string;
  brand: string;
  owner: SiteOwner;
  phoneDisplay: string;
  phoneE164: string;
  email: string;
  address: SiteAddress;
  serviceAreas: readonly string[];
  domain: string;
  schemaType: "ProfessionalService";
  social: SiteSocial;
  /** Schema.org sameAs — confirmed profiles only (no placeholder Maps/Apple/Bing). */
  sameAs: readonly string[];
  ogImage: string;
  analytics: SiteAnalytics;
  referrals: SiteReferrals;
  /** FormSubmit contact endpoint (derived from email). */
  formSubmitEndpoint: string;
  colors: SiteColors;
  /** Footer / legal copyright calendar year (explicit for SSG builds). */
  copyrightYear: number;
  /** ISO date (YYYY-MM-DD) — first public ship / repo initial commit. */
  publishedAt: string;
  /** ISO date (YYYY-MM-DD) — last meaningful content/schema refresh (Gate 100). */
  updatedAt: string;
}

const social: SiteSocial = {
  linkedin: "https://www.linkedin.com/in/michael-huerta-6240189a/",
  twitter: "https://x.com/UniversalDynLLC",
  facebook: "https://www.facebook.com/UniversalDynamicLLC",
  // Empty until a public channel exists — @UniversalDynamic returned HTTP 404 (2026-12-07 audit).
  youtube: "",
};

export const siteConfig: SiteConfig = {
  mode: "A",

  businessName: "Universal Dynamic Consulting Services LLC",
  alternateName: "Universal Dynamic",
  brand: "Universal Dynamic",

  owner: {
    name: "Michael Huerta",
    jobTitle: "CEO & Founder",
  },

  phoneDisplay: "(979) 417-6489",
  phoneE164: "+19794176489",
  email: "michael@universal-dynamic.com",

  address: {
    addressLocality: "Lake Jackson",
    addressRegion: "TX",
    postalCode: "77566",
    addressCountry: "US",
  },

  serviceAreas: [
    "Lake Jackson",
    "Freeport",
    "Angleton",
    "Clute",
    "Richwood",
    "Brazoria",
    "West Columbia",
    "Sweeny",
    "Surfside Beach",
    "Danbury",
    "Pearland",
    "Alvin",
    "Manvel",
    "Friendswood",
    "League City",
    "Webster",
    "Texas City",
    "Bay City",
    "Sugar Land",
    "Missouri City",
    "Brazoria County",
    "Greater Houston",
  ],

  domain: "https://universal-dynamic.com",
  schemaType: "ProfessionalService",

  social,

  // Confirmed public profiles only — GBP claimed; Apple / Bing / YouTube queued.
  sameAs: [
    social.linkedin,
    social.twitter,
    social.facebook,
    "https://www.google.com/maps?cid=105280992748935528",
  ],

  ogImage: "/og-image.jpg",

  analytics: {
    ga4MeasurementId: "G-DNXEY3KTKZ",
  },

  referrals: {
    googleWorkspaceUrl: "https://referworkspace.app.goo.gl/Uc52",
  },

  formSubmitEndpoint: "https://formsubmit.co/michael@universal-dynamic.com",

  colors: {
    charcoal: "#0a0a0a",
    gold: "#c5a572",
    cream: "#e0e0e0",
    navy: "#141e26",
  },

  // Freshness SoT — mirror in index.html JSON-LD + sitemap lastmod.
  copyrightYear: 2026,
  publishedAt: "2026-08-05",
  updatedAt: "2026-12-07",
};

/** Human-readable "Updated …" for crawlable footer copy (UTC calendar date). */
export function formatUpdatedDisplay(isoDate: string = siteConfig.updatedAt): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** tel: href from E.164 */
export const phoneHref = `tel:${siteConfig.phoneE164}`;

/** mailto: href */
export const emailHref = `mailto:${siteConfig.email}`;

/** City, ST ZIP (no street — service-area business) */
export const addressDisplay = `${siteConfig.address.addressLocality}, ${siteConfig.address.addressRegion} ${siteConfig.address.postalCode}`;

/** Absolute OG image URL */
export const ogImageAbsolute = `${siteConfig.domain}${siteConfig.ogImage}`;
