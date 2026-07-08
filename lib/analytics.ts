/**
 * Analytics-ready event hooks. No provider is wired up yet — events are
 * pushed to window.dataLayer (if present) so GTM/GA4/Meta Pixel can be added
 * later without touching component code.
 */

export type AnalyticsEvent =
  | "cta_click"
  | "quote_form_started"
  | "quote_form_submitted"
  | "pricing_card_selected";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  props: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;

  const payload = { event, ...props, timestamp: Date.now() };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", payload);
  }
}
