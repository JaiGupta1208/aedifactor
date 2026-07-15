export type BusinessStage = "New business" | "Existing business";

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
 * now). Front-end code refers to submissions as launch requests.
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
