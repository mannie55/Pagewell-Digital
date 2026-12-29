"use client";

import { openCookieSettings } from "@/lib/cookie-consent";

/** Footer link that reopens the cookie banner on its settings. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}
