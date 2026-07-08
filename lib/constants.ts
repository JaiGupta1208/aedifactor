/**
 * Site-wide editable content. Marketing copy, nav, testimonials and social
 * proof all live here so the site can be updated without touching components.
 */

// ---------------------------------------------------------------------------
// Social proof metric
// ---------------------------------------------------------------------------
// Only display a customer-count claim if you have a real proof source.
// Toggle via NEXT_PUBLIC_SHOW_CUSTOMER_METRIC=true in .env, then set the
// metric text below.
export const SHOW_CUSTOMER_METRIC =
  process.env.NEXT_PUBLIC_SHOW_CUSTOMER_METRIC === "true";

// Displayed when SHOW_CUSTOMER_METRIC is true. Do not enable without proof.
export const CUSTOMER_METRIC = "1000+ customers served";

// Displayed by default (no unverifiable claims).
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
  tagline: "You do the work that actually matters. We’ll handle the boring bit.",
  subline:
    "aedifactor turns your idea, service, or product into a premium website and launch-ready business presence in one focused week.",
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
  { label: "What we handle", href: "#what-we-handle" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Quote", href: "#quote" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
] as const;

export const QUOTE_SECTION_ID = "quote";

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
      "The biggest relief was not having to explain things to five different people. The copy, design, and setup came together in one clean process.",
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
