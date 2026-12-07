import {
  addressDisplay,
  emailHref,
  formatUpdatedDisplay,
  phoneHref,
  siteConfig,
} from "../config/siteConfig";

export interface FooterSocialLink {
  name: string;
  href: string;
}

export interface FooterLegalLink {
  name: string;
  href: string;
  isExternal?: boolean;
}

export interface FooterContent {
  brandName: string;
  brandTagline: string;
  addressLines: string[];
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  serviceAreaNote: string;
  copyrightText: string;
  copyrightYear: number;
  /** Crawlable freshness line — mirrors siteConfig.updatedAt / JSON-LD dateModified. */
  updatedLabel: string;
  updatedAtIso: string;
  socialLinks: {
    linkedin: string;
    twitter: string;
    facebook: string;
    youtube: string;
  };
  legalLinks: FooterLegalLink[];
}

export const footerContent: FooterContent = {
  brandName: siteConfig.brand,
  brandTagline: "Consulting Services LLC",
  addressLines: [addressDisplay],
  phoneDisplay: siteConfig.phoneDisplay,
  phoneHref,
  email: siteConfig.email,
  emailHref,
  serviceAreaNote: "Serving Brazoria County & Greater Houston",
  copyrightText: "Universal Dynamic Consulting Services LLC",
  copyrightYear: siteConfig.copyrightYear,
  updatedLabel: `Updated ${formatUpdatedDisplay(siteConfig.updatedAt)}`,
  updatedAtIso: siteConfig.updatedAt,
  socialLinks: {
    linkedin: siteConfig.social.linkedin,
    twitter: siteConfig.social.twitter,
    facebook: siteConfig.social.facebook,
    youtube: siteConfig.social.youtube,
  },
  legalLinks: [
    { name: "About", href: "/about" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "/contact" },
    { name: "Lake Jackson, TX", href: "/services/lake-jackson-tx" },
    { name: "Brazoria County, TX", href: "/services/brazoria-county-tx" },
    { name: "Local SEO guide", href: "/guides/local-seo-texas-service-area" },
    { name: "Mode A SSG guide", href: "/guides/mode-a-ssg-firebase-hosting" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
  ],
};
