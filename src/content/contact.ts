export interface ContactContent {
  sectionId: string;
  badge: string;
  heading: string;
  subhead: string;
  inquiryOptions: string[];
  platformOptions: { value: string; label: string }[];
  paymentOptions: { value: string; label: string }[];
}

export const contactContent: ContactContent = {
  sectionId: "contact",
  badge: "Get in Touch",
  heading: "Schedule Your Consultation",
  subhead:
    "Ready for web design, local SEO, or a self-hosted Google Cloud launch? Submit a short request—optional platform details help us prep.",
  // Lead with website / local SEO (AI-search + design review); filings stay available.
  inquiryOptions: [
    "Website redesign / new site (Google Cloud)",
    "Local SEO & Google Business Profile",
    "Website + local SEO package",
    "Texas filings / SAM.gov readiness",
    "General inquiry",
  ],
  platformOptions: [
    { value: "No website yet", label: "No website yet" },
    { value: "Squarespace / Wix / GoDaddy", label: "Squarespace / Wix / GoDaddy" },
    { value: "WordPress / WooCommerce", label: "WordPress / Woo" },
    { value: "Shopify", label: "Shopify" },
    { value: "Custom / other host", label: "Custom / other" },
  ],
  paymentOptions: [
    { value: "No / invoicing only", label: "No / invoicing only" },
    { value: "Yes — cards / e-commerce", label: "Yes — cards / e-com" },
    { value: "Planning to add soon", label: "Planning to add" },
  ],
};
