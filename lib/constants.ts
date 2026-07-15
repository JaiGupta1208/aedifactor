/**
 * Site-wide editable content, aligned to the Aedifactor Product Bible v1.0.
 */

// ---------------------------------------------------------------------------
// Social proof metric
// ---------------------------------------------------------------------------
export const SHOW_CUSTOMER_METRIC =
  process.env.NEXT_PUBLIC_SHOW_CUSTOMER_METRIC === "true";

export const CUSTOMER_METRIC = "1000+ customers served";

export const DEFAULT_PROOF_LINE =
  "Built for ambitious founders, creators, and growing businesses.";

export const SOCIAL_PROOF_LINE = SHOW_CUSTOMER_METRIC
  ? CUSTOMER_METRIC
  : DEFAULT_PROOF_LINE;

// ---------------------------------------------------------------------------
// Brand
// ---------------------------------------------------------------------------
export const BRAND = {
  name: "aedifactor",
  product: "Aedifactor Launch™",
  tagline: "We don’t build websites. We launch businesses.",
  subline:
    "Aedifactor Launch™ turns your business into a professional, launch-ready website in about 14 days. Explain it once. We handle the rest.",
} as const;

// Footer contact placeholders — replace with real details before launch.
export const CONTACT = {
  email: "hello@aedifactor.com",
  whatsapp: "+91 XXXXX XXXXX",
} as const;

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------
export const NAV_LINKS = [
  { label: "What's included", href: "#included" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const QUOTE_SECTION_ID = "start";

// ---------------------------------------------------------------------------
// Core philosophy — from the Product Bible
// ---------------------------------------------------------------------------
export const CORE_PHILOSOPHY = [
  "One core product.",
  "Customers explain their business once.",
  "We make the design decisions.",
  "Fast is a feature.",
  "Beautiful is the minimum.",
  "Done beats perfect.",
  "Automation first.",
] as const;

// ---------------------------------------------------------------------------
// What's included in every launch
// ---------------------------------------------------------------------------
export const INCLUDED_ITEMS = [
  "Responsive website",
  "Mobile optimization",
  "Professional copy",
  "Modern UI/UX",
  "Contact forms",
  "Domain connection",
  "Managed hosting",
  "SSL",
  "Business email setup",
  "Search Engine Ready setup",
  "Analytics",
  "Launch",
  "Credentials",
  "Launch guide",
  "One structured revision",
] as const;

// ---------------------------------------------------------------------------
// Ideal customer / not for
// ---------------------------------------------------------------------------
export const IDEAL_CUSTOMER = [
  "Busy entrepreneurs and SMBs",
  "People wanting a done-for-you online presence",
  "Customers who value speed over endless customization",
] as const;

export const NOT_FOR = [
  "Enterprise software",
  "Unlimited revisions",
  "Daily meetings",
  "Open-ended consulting",
  "Complex custom applications",
] as const;

// ---------------------------------------------------------------------------
// What we don't do
// ---------------------------------------------------------------------------
export const WHAT_WE_DONT_DO = [
  "Unlimited revisions",
  "Advertising management",
  "Social media management",
  "SEO retainers",
  "WhatsApp project management",
  "Guarantee rankings, leads, or revenue",
] as const;

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
// PLACEHOLDER marketing copy. These are illustrative testimonials written
// in-house — replace them with real, permissioned client stories before
// running heavy paid ads or making advertising claims.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I had the product and the Instagram page, but no real website or structure. aedifactor made everything feel premium, clear, and ready to share.",
    name: "Aarohi M.",
    role: "Skincare founder",
  },
  {
    quote:
      "This was the easiest investment I’ve made. I explained my business once and two weeks later I had a site I was proud to send people.",
    name: "Rhea S.",
    role: "Coach and creator",
  },
  {
    quote:
      "I thought I needed just a website. What I actually needed was clarity. The final version made my offer feel much easier to understand.",
    name: "Kabir A.",
    role: "Service business owner",
  },
];
