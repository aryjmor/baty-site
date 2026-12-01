/**
 * Privacy-conscious analytics (Plausible-compatible). Only event names and coarse,
 * non-identifying properties are sent — never addresses, contact details or profiles.
 */
export type AnalyticsEvent =
  | "address_search_started" | "address_selected" | "address_analysis_completed" | "address_report_downloaded"
  | "lifestyle_match_started" | "lifestyle_step_completed" | "lifestyle_match_completed"
  | "property_viewed" | "property_inquiry_submitted" | "advisory_lead_submitted" | "consultation_requested";

type Props = Record<string, string | number | boolean>;
declare global { interface Window { plausible?: (e: string, o?: { props?: Props }) => void } }

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  try { window.plausible?.(event, props ? { props } : undefined); } catch { /* never break UX for analytics */ }
}
