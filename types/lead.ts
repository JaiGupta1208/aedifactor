export type BuildType =
  | "Website for an existing business"
  | "Landing page for a new idea"
  | "Personal brand website"
  | "Service business website"
  | "Product/business launch page"
  | "Not sure yet";

export type HelpLevel =
  | "I know exactly what I need"
  | "I have a rough idea"
  | "I need help shaping the offer"
  | "I don’t know what I need";

export interface QuoteContactDetails {
  name: string;
  email: string;
  whatsapp: string;
  city: string;
  businessType: string;
  message: string;
}

/**
 * Row shape for the internal `leads` table (kept as-is in the database for
 * now). Front-end code refers to submissions as quote requests.
 */
export interface QuoteRequestRecord {
  name: string;
  email: string;
  phone: string;
  city: string;
  business_type: string;
  business_stage: string;
  selected_needs: string[];
  budget_range: string;
  timeline: string;
  message: string;
  estimated_package: string;
  estimated_price_range: string;
  source: string;
}
