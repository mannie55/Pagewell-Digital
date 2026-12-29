/**
 * The visitor's cookie choice: one small store shared by the banner, the
 * footer's "Cookie settings" link and the analytics loader.
 *
 * Saved twice so it sticks:
 * - a first-party cookie on the whole site (www. and the bare domain share it),
 * - localStorage, whose "storage" event closes the banner in every open tab.
 * Either copy is enough to count as decided.
 */

export const COOKIE_CONSENT_KEY = "pw-cookie-consent";
/** Bump to ask everyone again (for example after adding a new cookie group). */
const VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 180; // 180 days
/** Same-tab updates: the "storage" event only reaches other tabs. */
const CHANGE_EVENT = "pw-cookie-consent-change";
/** The footer link asks the banner to reopen on "Manage preferences". */
export const OPEN_EVENT = "pw-cookie-settings-open";

export type CookieConsent = {
  v: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO date the choice was made. */
  decidedAt: string;
};

function parse(raw: string | null | undefined): CookieConsent | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<CookieConsent>;
    if (
      // Choices saved before versioning (no "v") count as version 1.
      (value?.v ?? 1) !== VERSION ||
      typeof value.analytics !== "boolean" ||
      typeof value.marketing !== "boolean"
    ) {
      return null;
    }
    return value as CookieConsent;
  } catch {
    return null;
  }
}

function readCookie(): string | null {
  const prefix = `${COOKIE_CONSENT_KEY}=`;
  const hit = document.cookie.split("; ").find((c) => c.startsWith(prefix));
  if (!hit) return null;
  try {
    return decodeURIComponent(hit.slice(prefix.length));
  } catch {
    return null;
  }
}

/** ".example.com" for example.com and www.example.com; none for localhost/IPs/hosting subdomains. */
function cookieDomain(): string {
  const host = location.hostname;
  if (!host.includes(".") || /^[\d.]+$/.test(host) || host.includes(":")) {
    return "";
  }
  if (/\.(workers|pages)\.dev$/.test(host)) return "";
  return `; Domain=.${host.replace(/^www\./, "")}`;
}

function writeCookie(value: string) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  const base = `${COOKIE_CONSENT_KEY}=${encodeURIComponent(value)}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
  document.cookie = base + cookieDomain();
  // Some hosts refuse a Domain cookie (public suffixes): fall back to this host only.
  if (readCookie() !== value) document.cookie = base;
}

// Cache so useSyncExternalStore gets a stable object between reads.
let cachedRaw: string | null | undefined;
let cached: CookieConsent | null = null;

export function readCookieConsent(): CookieConsent | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(COOKIE_CONSENT_KEY);
  } catch {
    // Storage blocked: the cookie copy still works.
  }
  if (!parse(raw)) raw = readCookie();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parse(raw);
  }
  return cached;
}

export function saveCookieConsent(
  choice: Pick<CookieConsent, "analytics" | "marketing">,
) {
  const value = JSON.stringify({
    v: VERSION,
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    decidedAt: new Date().toISOString(),
  } satisfies CookieConsent);
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Private mode or storage blocked: the cookie copy still works.
  }
  writeCookie(value);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** For useSyncExternalStore: other tabs, this tab, and pages restored by Back. */
export function subscribeCookieConsent(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === COOKIE_CONSENT_KEY) onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("pageshow", onChange);
  window.addEventListener("focus", onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("pageshow", onChange);
    window.removeEventListener("focus", onChange);
  };
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
