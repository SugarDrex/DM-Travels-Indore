type Gtag = (command: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

// Sends a Google Ads / Analytics event when a visitor taps call or WhatsApp.
// Swap "contact_click" for your own conversion event if you create one in Google Ads.
export function trackConversion(label: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "contact_click", { event_category: "cab_booking", event_label: label });
}
