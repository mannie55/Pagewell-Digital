"use client";

import { Cookie } from "@phosphor-icons/react/ssr";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { saveCookieConsent } from "@/lib/cookie-consent";

// The switches (Base UI) load only when someone opens "Manage".
const CookiePreferences = dynamic(() => import("./cookie-preferences"), {
  ssr: false,
  loading: () => <div className="h-48" aria-hidden />,
});

/**
 * The cookie banner: a floating card bottom-left on large screens, a sheet
 * along the bottom on phones. Not modal: the page stays usable behind it.
 * Any choice is saved (lib/cookie-consent.ts) and closes it for good.
 */
export default function CookieBanner({ onClose }: { onClose: () => void }) {
  const [managing, setManaging] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  // "Manage" disappears when pressed; focus moves to the panel, not the page top.
  const region = useRef<HTMLDivElement>(null);

  const decide = (c: typeof choice) => {
    saveCookieConsent(c);
    onClose();
  };

  return (
    <div
      ref={region}
      tabIndex={-1}
      role="region"
      aria-label="Cookie consent"
      className="scheme-1 border-border fixed inset-x-2 bottom-2 z-[60] flex max-h-[calc(100svh-1rem)] flex-col gap-4 overflow-y-auto rounded-lg border bg-white p-4 text-neutral-darkest shadow-xl outline-none transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-[24rem] md:p-5"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="bg-flamingo-lightest text-flamingo-dark grid size-9 shrink-0 place-items-center rounded-sm"
        >
          <Cookie weight="fill" className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-regular font-medium">We use cookies</p>
          <p className="text-small text-muted">
            We remember your choices in this browser. With your permission,
            Cloudflare Web Analytics measures traffic and page speed.{" "}
            <Link
              href="/privacy#cookies"
              className="text-neutral-darkest underline underline-offset-4"
            >
              Privacy &amp; cookies
            </Link>
          </p>
        </div>
      </div>

      {managing && (
        <CookiePreferences
          analytics={choice.analytics}
          marketing={choice.marketing}
          onChange={(key, on) => setChoice((c) => ({ ...c, [key]: on }))}
        />
      )}

      <div className="grid grid-cols-2 gap-2">
        {managing ? (
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => decide(choice)}
            >
              Save choices
            </Button>
            <Button
              size="sm"
              onClick={() => decide({ analytics: true, marketing: true })}
            >
              Accept all
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => decide({ analytics: false, marketing: false })}
            >
              Reject
            </Button>
            <Button
              size="sm"
              onClick={() => decide({ analytics: true, marketing: true })}
            >
              Accept all
            </Button>
            <Button
              variant="link"
              size="sm"
              className="text-muted col-span-2 h-auto justify-self-center py-1 underline underline-offset-4"
              onClick={() => {
                setManaging(true);
                region.current?.focus();
              }}
            >
              Manage preferences
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
