"use client";

import { Cookie } from "@phosphor-icons/react/ssr";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { saveCookieConsent, type CookieConsent } from "@/lib/cookie-consent";

// The switches (Base UI) load only when someone opens "Manage".
const CookiePreferences = dynamic(() => import("./cookie-preferences"), {
  ssr: false,
  loading: () => <div className="h-48" aria-hidden />,
});

type Choice = { analytics: boolean; marketing: boolean };

/**
 * The cookie banner. Phones: a slim bar along the bottom (one line of text,
 * one row of buttons) that stays clear of the hero buttons. Larger screens:
 * a small card bottom-left. Not modal: the page stays usable behind it.
 * Reject and Accept carry equal weight, as consent rules expect.
 */
export default function CookieBanner({
  instant = false,
  startManaging = false,
  initial,
  onClose,
}: {
  /** Skip the entrance (already seen this visit, or opened from the footer). */
  instant?: boolean;
  /** Open straight on the switches (footer "Cookie settings"). */
  startManaging?: boolean;
  /** The saved choice, when reopening. */
  initial?: CookieConsent;
  onClose: () => void;
}) {
  const [managing, setManaging] = useState(startManaging);
  const [choice, setChoice] = useState<Choice>({
    analytics: initial?.analytics ?? false,
    marketing: initial?.marketing ?? false,
  });
  // "Manage" disappears when pressed; focus moves to the panel, not the page top.
  const region = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startManaging) region.current?.focus();
  }, [startManaging]);

  const decide = (c: Choice) => {
    saveCookieConsent(c);
    onClose();
  };

  return (
    <div
      ref={region}
      tabIndex={-1}
      role="region"
      aria-label="Cookie consent"
      onKeyDown={(e) => {
        // Esc only closes a reopened panel; a first-time visitor must choose.
        if (e.key === "Escape" && initial) onClose();
      }}
      className={cn(
        "scheme-1 border-border text-neutral-darkest fixed inset-x-2 bottom-2 z-[60] flex max-h-[calc(100svh-1rem)] flex-col gap-3 overflow-y-auto rounded-lg border bg-white p-3 shadow-xl outline-none sm:inset-x-auto sm:bottom-4 sm:left-4 sm:w-[23rem] sm:gap-4 sm:p-5",
        !instant &&
          "transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:translate-y-4 starting:opacity-0",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className="bg-flamingo-lightest text-flamingo-dark hidden size-9 shrink-0 place-items-center rounded-sm sm:grid"
        >
          <Cookie weight="fill" className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-regular hidden font-medium sm:block">
            {managing ? "Cookie settings" : "We use cookies"}
          </p>
          <p className="text-small text-muted">
            {managing
              ? "Choose what we may use. You can change this any time from the footer."
              : "We measure traffic to improve the site, only if you agree."}{" "}
            <Link
              href="/privacy#cookies"
              className="text-neutral-darkest whitespace-nowrap underline underline-offset-4"
            >
              Learn more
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

      {managing ? (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" size="sm" onClick={() => decide(choice)}>
            Save choices
          </Button>
          <Button
            size="sm"
            onClick={() => decide({ analytics: true, marketing: true })}
          >
            Accept all
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Button
            variant="link"
            size="sm"
            className="text-muted hover:text-neutral-darkest tap-target mr-auto underline underline-offset-4"
            onClick={() => {
              setManaging(true);
              region.current?.focus();
            }}
          >
            Manage
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="px-3.5 sm:px-5"
            onClick={() => decide({ analytics: false, marketing: false })}
          >
            Reject
          </Button>
          <Button
            size="sm"
            className="px-3.5 sm:px-5"
            onClick={() => decide({ analytics: true, marketing: true })}
          >
            Accept
          </Button>
        </div>
      )}
    </div>
  );
}
