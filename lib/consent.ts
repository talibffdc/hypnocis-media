export interface CookieConsentState {
  version: number;
  timestamp: string;
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  hasInteracted: boolean;
}

export const CONSENT_COOKIE_NAME = "hypnocis_cookie_consent";
export const CONSENT_STORAGE_KEY = "hypnocis_cookie_consent";
export const CONSENT_EVENT_NAME = "hypnocis-consent-updated";
export const OPEN_MANAGER_EVENT = "hypnocis-open-cookie-manager";
export const CURRENT_CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days (~6 months)

export const DEFAULT_CONSENT: CookieConsentState = {
  version: CURRENT_CONSENT_VERSION,
  timestamp: "",
  necessary: true,
  analytics: false,
  marketing: false,
  hasInteracted: false,
};

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)(${name})=([^;]*)`));
  return match ? decodeURIComponent(match[3]) : null;
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  if (typeof document === "undefined") return;
  const secure = typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
}

export function getConsentState(): CookieConsentState {
  if (typeof window === "undefined") return DEFAULT_CONSENT;

  try {
    // 1. Try reading from first-party cookie
    const cookieVal = readCookie(CONSENT_COOKIE_NAME);
    if (cookieVal) {
      const parsed = JSON.parse(cookieVal);
      if (parsed && typeof parsed === "object" && parsed.version === CURRENT_CONSENT_VERSION) {
        return {
          version: parsed.version,
          timestamp: parsed.timestamp || new Date().toISOString(),
          necessary: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          hasInteracted: true,
        };
      }
    }

    // 2. Fallback to localStorage
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === "object" && parsed.version === CURRENT_CONSENT_VERSION) {
        return {
          version: parsed.version,
          timestamp: parsed.timestamp || new Date().toISOString(),
          necessary: true,
          analytics: Boolean(parsed.analytics),
          marketing: Boolean(parsed.marketing),
          hasInteracted: true,
        };
      }
    }
  } catch {
    // Parsing error fallback
  }

  return DEFAULT_CONSENT;
}

export function saveConsentChoice(choice: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentState {
  const state: CookieConsentState = {
    version: CURRENT_CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    hasInteracted: true,
  };

  const payload = JSON.stringify(state);

  // Write to both first-party cookie (6 months) and localStorage
  writeCookie(CONSENT_COOKIE_NAME, payload, CONSENT_MAX_AGE_SECONDS);
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, payload);
    // Backward compatibility flag
    localStorage.setItem("cookie_consent", "granted");
  } catch {
    // LocalStorage quota or access exception
  }

  // Dispatch custom event for real-time reactivity across components and script loaders
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent(CONSENT_EVENT_NAME, {
        detail: state,
      })
    );
  }

  return state;
}

export function hasConsentFor(category: "necessary" | "analytics" | "marketing"): boolean {
  if (category === "necessary") return true;
  const state = getConsentState();
  if (!state.hasInteracted) return false;
  return Boolean(state[category]);
}

export function openCookieManager() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_MANAGER_EVENT));
  }
}
