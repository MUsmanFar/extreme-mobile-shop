type EventData = Record<string, string | number>;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
export const gaId = process.env.NEXT_PUBLIC_GA4_ID || "";
export const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "";
export const analyticsEnabled =
  /^GTM-[A-Z0-9]+$/.test(gtmId) || /^G-[A-Z0-9]+$/.test(gaId);
export function track(event: string, data: EventData = {}) {
  if (typeof window === "undefined" || !analyticsEnabled) return;
  try {
    if (localStorage.getItem("extreme:analytics") !== "allow") return;
  } catch {
    return;
  }
  if (/^GTM-[A-Z0-9]+$/.test(gtmId)) window.dataLayer?.push({ event, ...data });
  else window.gtag?.("event", event, data);
}
