/**
 * Aedifactor Launch™ pricing — mirrors the Product Bible's Recommended
 * Pricing table exactly. One core product, a fixed add-on menu, and an
 * optional monthly Care Plan. Client-side estimate only.
 */

export const BASE_PRODUCT = {
  label: "Aedifactor Launch™",
  price: 59_000,
  timeline: "~14 days",
} as const;

export const EXTRA_LANDING_PAGE_PRICE = 7_500;
export const MAX_EXTRA_PAGES = 6;

export interface AddOn {
  id: string;
  label: string;
  purpose: string;
  price: number | null; // null = priced on request
}

export const ADD_ONS: AddOn[] = [
  { id: "brand-kit", label: "Brand Kit", purpose: "Identity", price: 25_000 },
  { id: "ai-chatbot", label: "AI Chatbot", purpose: "Support", price: 15_000 },
  { id: "booking", label: "Booking", purpose: "Appointments", price: 10_000 },
  {
    id: "payment-gateway",
    label: "Payment Gateway",
    purpose: "Online payments",
    price: 10_000,
  },
  {
    id: "priority-delivery",
    label: "Priority Delivery",
    purpose: "Faster launch",
    price: 20_000,
  },
  {
    id: "multilingual",
    label: "Multilingual",
    purpose: "Additional languages",
    price: null,
  },
  {
    id: "major-revision-pack",
    label: "Major Revision Pack",
    purpose: "Large scope changes",
    price: 12_500,
  },
];

export const CARE_PLAN = {
  label: "Care Plan",
  price: 3_900,
  cadence: "/month",
  includes: [
    "Hosting",
    "SSL",
    "Security",
    "Backups",
    "Monitoring",
    "Reasonable content updates",
    "Technical support",
  ],
} as const;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface OrderEstimate {
  total: number;
  headline: string;
  requiresCustomQuote: boolean;
  lineItems: { label: string; price: number | null }[];
}

export function calculateOrder(
  selectedAddonIds: string[],
  extraPages: number,
  carePlan: boolean
): OrderEstimate {
  const lineItems: { label: string; price: number | null }[] = [
    { label: BASE_PRODUCT.label, price: BASE_PRODUCT.price },
  ];

  let requiresCustomQuote = false;

  for (const addOn of ADD_ONS) {
    if (selectedAddonIds.includes(addOn.id)) {
      lineItems.push({ label: addOn.label, price: addOn.price });
      if (addOn.price === null) requiresCustomQuote = true;
    }
  }

  if (extraPages > 0) {
    lineItems.push({
      label: `Extra landing page${extraPages > 1 ? "s" : ""} × ${extraPages}`,
      price: extraPages * EXTRA_LANDING_PAGE_PRICE,
    });
  }

  if (carePlan) {
    lineItems.push({
      label: `${CARE_PLAN.label} (from month 1)`,
      price: CARE_PLAN.price,
    });
  }

  const total = lineItems.reduce(
    (sum, item) => sum + (item.price ?? 0),
    0
  );

  const headline = requiresCustomQuote
    ? `From ${formatINR(total)} + custom quote`
    : `Estimated total: ${formatINR(total)}`;

  return { total, headline, requiresCustomQuote, lineItems };
}
