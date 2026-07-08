/**
 * Dynamic quote builder pricing. Client-side estimate only — the final quote
 * is always confirmed after a real conversation.
 */

export const BASE_PRICE = 25_000;
export const BASE_LABEL = "Basic landing page / intro page";
export const EXTRA_PAGE_PRICE = 8_000;
export const MAX_EXTRA_PAGES = 8;

export interface QuoteFeature {
  id: string;
  label: string;
  price: number;
  description: string;
  /** Included when the visitor picks "help me do everything". */
  doEverything?: boolean;
  /** Selecting this flags the quote as needing a custom conversation. */
  custom?: boolean;
}

export const FEATURES: QuoteFeature[] = [
  {
    id: "copywriting",
    label: "Research-backed copywriting",
    price: 15_000,
    description:
      "Messaging shaped around your customer and the psychology behind why people buy.",
    doEverything: true,
  },
  {
    id: "brand-direction",
    label: "Brand direction",
    price: 15_000,
    description:
      "Visual direction, tone, and design choices that make your business feel premium.",
    doEverything: true,
  },
  {
    id: "offer-structure",
    label: "Offer / product structure",
    price: 20_000,
    description:
      "We package what you sell so people instantly understand it.",
    doEverything: true,
  },
  {
    id: "booking-contact",
    label: "Booking / contact setup",
    price: 7_500,
    description: "Clear ways for people to reach you, book you, or enquire.",
    doEverything: true,
  },
  {
    id: "whatsapp-cta",
    label: "WhatsApp CTA / contact setup",
    price: 5_000,
    description: "Click-to-chat buttons and simple WhatsApp contact paths.",
    doEverything: true,
  },
  {
    id: "payment-direction",
    label: "Payment / product direction",
    price: 10_000,
    description:
      "Guidance on the cleanest way to take payments or deliver your product.",
  },
  {
    id: "launch-assets",
    label: "Basic launch assets",
    price: 15_000,
    description:
      "The essentials you need to announce and share your business.",
    doEverything: true,
  },
  {
    id: "partner-referrals",
    label: "Partner referral coordination",
    price: 10_000,
    description:
      "For needs outside our scope, we connect you with trusted partners.",
  },
  {
    id: "priority-sprint",
    label: "Priority 7-day sprint",
    price: 20_000,
    description: "Your build jumps the queue and ships in one focused week.",
  },
  {
    id: "custom-section",
    label: "Custom section design",
    price: 10_000,
    description: "A bespoke section designed specifically for your business.",
  },
  {
    id: "advanced-custom",
    label: "Advanced custom request",
    price: 25_000,
    description:
      "Something more complex? We scope it properly and quote it fairly.",
    custom: true,
  },
];

export const DO_EVERYTHING_FEATURE_IDS = FEATURES.filter(
  (f) => f.doEverything
).map((f) => f.id);

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface QuoteEstimate {
  total: number;
  headline: string;
  customRecommended: boolean;
  lineItems: { label: string; price: number }[];
}

export function calculateQuote(
  selectedIds: string[],
  extraPages: number
): QuoteEstimate {
  const lineItems: { label: string; price: number }[] = [
    { label: BASE_LABEL, price: BASE_PRICE },
  ];

  if (extraPages > 0) {
    lineItems.push({
      label: `Extra website page${extraPages > 1 ? "s" : ""} × ${extraPages}`,
      price: extraPages * EXTRA_PAGE_PRICE,
    });
  }

  let customRecommended = false;
  for (const feature of FEATURES) {
    if (selectedIds.includes(feature.id)) {
      lineItems.push({ label: feature.label, price: feature.price });
      if (feature.custom) customRecommended = true;
    }
  }

  const total = lineItems.reduce((sum, item) => sum + item.price, 0);

  const headline = customRecommended
    ? "Custom quote recommended"
    : selectedIds.length === 0 && extraPages === 0
      ? `Estimated starting quote: ${formatINR(total)}`
      : `Estimated quote: ${formatINR(total)}`;

  return { total, headline, customRecommended, lineItems };
}

// ---------------------------------------------------------------------------
// "I don’t know what I need" — cross-component trigger. The hero and final
// CTA fire this; the quote builder listens and activates the full
// done-for-you path.
// ---------------------------------------------------------------------------
export const DO_EVERYTHING_EVENT = "aedifactor:do-everything";

export function requestDoEverything(): void {
  if (typeof window === "undefined") return;
  document
    .getElementById("quote")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.dispatchEvent(new Event(DO_EVERYTHING_EVENT));
}
