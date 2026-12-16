"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { readCookieConsent } from "@/lib/cookie-consent";

// The banner's own code loads only for visitors who haven't chosen yet.
const CookieBanner = dynamic(() => import("./cookie-banner"), { ssr: false });

/**
 * Mounts the cookie banner for first-time visitors. Renders nothing on the
 * server and nothing until it's time to show, so there's no hydration
 * mismatch and no layout shift (the banner is fixed). Skipped under browser
 * automation (navigator.webdriver), which keeps it out of the e2e pictures.
 *
 * When: on large screens after a short pause (it sits bottom-left, clear of
 * the hero's centred buttons). On phones and tablets it would cover the hero
 * buttons, so it waits for the first scroll instead.
 */
export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (navigator.webdriver || readCookieConsent()) return;

    const show = () => setOpen(true);
    const onScroll = () => {
      if (window.scrollY > 120) show();
    };
    let timer = 0;
    if (window.matchMedia("(min-width: 64rem)").matches) {
      timer = window.setTimeout(show, 1500);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return open ? <CookieBanner onClose={() => setOpen(false)} /> : null;
}
