/**
 * The visitor's cookie choice, kept in localStorage. Nothing reads it yet:
 * the site sets no analytics or marketing cookies today. When analytics is
 * added, load it only if `readCookieConsent()?.analytics` is true.
 */
export const COOKIE_CONSENT_KEY = "pw-cookie-consent";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** ISO date the choice was made. */
  decidedAt: string;
};

export function readCookieConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    return raw ? (JSON.parse(raw) as CookieConsent) : null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(
  choice: Pick<CookieConsent, "analytics" | "marketing">,
) {
  const value: CookieConsent = {
    necessary: true,
    ...choice,
    decidedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(value));
  } catch {
    // Private mode or storage blocked: the banner just shows again next visit.
  }
}
