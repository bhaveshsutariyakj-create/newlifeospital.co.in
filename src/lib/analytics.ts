export const GA_MEASUREMENT_ID = "G-TSJ0VQJD6M";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type TrackParamValue = string | number | boolean;
type TrackParams = Record<string, TrackParamValue | undefined>;

const getGtag = (): ((...args: unknown[]) => void) | null => {
  if (typeof window === "undefined") return null;
  return typeof window.gtag === "function" ? window.gtag : null;
};

export const track = (name: string, params?: TrackParams): void => {
  try {
    const gtag = getGtag();
    if (!gtag) return;
    if (params) {
      const cleanParams: Record<string, TrackParamValue> = {};
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          cleanParams[key] = value;
        }
      }
      gtag("event", name, cleanParams);
    } else {
      gtag("event", name);
    }
  } catch {
    // Never throw if analytics is blocked or unavailable
  }
};

export const trackPageView = (pagePath: string): void => {
  try {
    const gtag = getGtag();
    if (!gtag) return;
    gtag("event", "page_view", {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  } catch {
    // Never throw if analytics is blocked or unavailable
  }
};

let debugInitialized = false;

export const initDebugMode = (): void => {
  try {
    if (debugInitialized || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("ga_debug") === "1") {
      const gtag = getGtag();
      if (!gtag) return;
      debugInitialized = true;
      gtag("config", GA_MEASUREMENT_ID, {
        debug_mode: true,
        send_page_view: false,
      });
    }
  } catch {
    // Never throw if analytics is blocked or unavailable
  }
};
