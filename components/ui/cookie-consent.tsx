"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  type CookieConsent as CookieConsentType,
  OPEN_EVENT,
  readCookieConsent,
  subscribeCookieConsent,
} from "@/lib/cookie-consent";

// The banner's own code loads only for visitors who haven't chosen yet.
const CookieBanner = dynamic(() => import("./cookie-banner"), { ssr: false });

/** Set once the banner has been shown in this tab's visit. */
const SEEN_KEY = "pw-cookie-banner-seen";
const FIRST_SHOW_DELAY = 1200;
const LARGE_SCREEN = "(min-width: 64rem)";
const SCROLL_TRIGGER = 120;

function loadAnalytics() {
  const token = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN?.trim();
  if (!token || readCookieConsent()?.analytics !== true) return;
  if (document.getElementById("cf-web-analytics")) return;

  const beacon = document.createElement("script");
  beacon.id = "cf-web-analytics";
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token });
  document.head.appendChild(beacon);
}

function seenThisVisit() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** The server can't know the choice: render nothing until the browser reads it. */
const PENDING = "pending" as const;
const serverSnapshot = () => PENDING;

/**
 * Mounts the cookie banner until the visitor chooses, and again when they
 * press "Cookie settings" in the footer.
 *
 * - The choice is read from one store (lib/cookie-consent.ts), so a choice
 *   made in any tab closes the banner in every tab, and Back never brings
 *   back a stale banner.
 * - Large screens: appears after a short pause. Phones and tablets: appears
 *   once the visitor scrolls past the hero buttons (also when a page reopens
 *   already scrolled). After the first time in a visit it shows without the
 *   entrance, so it doesn't "pop" on each page.
 * - Skipped under browser automation (navigator.webdriver) unless a test opts
 *   in with window.__pwCookieTest, which keeps it out of the e2e pictures.
 */
export function CookieConsent() {
  const consent = useSyncExternalStore<
    CookieConsentType | null | typeof PENDING
  >(subscribeCookieConsent, readCookieConsent, serverSnapshot);
  const [ready, setReady] = useState(false);
  const [instant, setInstant] = useState(false);
  const [reopened, setReopened] = useState(false);

  const automated =
    consent !== PENDING &&
    navigator.webdriver &&
    !(window as { __pwCookieTest?: boolean }).__pwCookieTest;
  const undecided = consent === null && !automated;

  useEffect(() => {
    if (consent && consent !== PENDING) loadAnalytics();
  }, [consent]);

  useEffect(() => {
    if (!undecided) return;
    const seen = seenThisVisit();
    const reveal = () => {
      setInstant(seen);
      setReady(true);
    };

    // Large screens: the card sits bottom-left, clear of the hero buttons.
    if (window.matchMedia(LARGE_SCREEN).matches) {
      const timer = window.setTimeout(reveal, seen ? 0 : FIRST_SHOW_DELAY);
      return () => window.clearTimeout(timer);
    }

    // Phones and tablets: the hero buttons sit at the bottom of the first
    // screen, so the bar waits until the visitor has scrolled past them.
    // Checked straight away too: a reload can reopen the page already scrolled.
    const onScroll = () => {
      if (window.scrollY < SCROLL_TRIGGER) return;
      window.removeEventListener("scroll", onScroll);
      reveal();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const check = window.setTimeout(onScroll, 0);
    return () => {
      window.clearTimeout(check);
      window.removeEventListener("scroll", onScroll);
    };
  }, [undecided]);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const show = reopened || (undecided && ready);

  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Storage blocked: it simply animates in on each page.
    }
  }, [show]);

  if (!show) return null;
  return (
    <CookieBanner
      key={reopened ? "settings" : "first"}
      instant={instant || reopened}
      startManaging={reopened}
      initial={consent && consent !== PENDING ? consent : undefined}
      onClose={() => setReopened(false)}
    />
  );
}
