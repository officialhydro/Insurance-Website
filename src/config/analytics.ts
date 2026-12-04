/**
 * Centralized Analytics & Verification Configuration
 *
 * Replace placeholder values with your real IDs in `.env.local` or directly here.
 * Non-essential scripts (GA4, GTM) are strictly gated behind CookieConsent.
 */
export const analyticsConfig = {
  ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "G-XXXXXXXXXX",
  gtmContainerId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || "GTM-XXXXXXX",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "REPLACE_WITH_GSC_VERIFICATION_TOKEN",
};

export function isGa4Configured(): boolean {
  return (
    Boolean(analyticsConfig.ga4MeasurementId) &&
    !analyticsConfig.ga4MeasurementId.includes("XXXXXXXXXX")
  );
}

export function isGtmConfigured(): boolean {
  return (
    Boolean(analyticsConfig.gtmContainerId) &&
    !analyticsConfig.gtmContainerId.includes("XXXXXXX")
  );
}
