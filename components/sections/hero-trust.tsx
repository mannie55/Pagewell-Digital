import { Star } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { clientRating, reach, webflowPartner } from "@/lib/trust";

/**
 * Webflow's verified seal: an eight-point rosette (two rounded squares, one
 * turned 45°) with a check. Drawn as SVG so it stays crisp on the dark hero;
 * the trimmed screenshot lives at public/images/badges/ for light surfaces.
 */
function WebflowSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2.5" fill="#146ef5" />
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2.5"
        fill="#146ef5"
        transform="rotate(45 12 12)"
      />
      <path
        d="m8.4 12.2 2.4 2.4 4.8-4.9"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** One 24-unit tile of rough continents; drawn twice so the loop is seamless. */
function Land({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* The Americas */}
      <path d="M3 5.5c1.6-1.2 3.6-.8 4 .6.3 1.1-.9 1.7-.6 2.9.3 1-.4 1.6-1.2 1.4-.6-.2-.4 1.2.2 2.1.7 1 .3 2.6-.6 3.3-.6-1-1.3-2.4-1.4-3.6-.1-1-1-1.6-1.3-2.6-.4-1.4 0-3.2.9-4.1Z" />
      {/* Europe and Africa */}
      <path d="M12.2 4.6c1.2-.5 2.6 0 2.8.9.2.8-.7 1.1-.5 1.8.3.8 1.6.5 2 1.4.5 1.1-.2 2.4-.9 3.3-.6.8-.5 2-1.2 2.7-.5-.6-.7-1.6-1.1-2.4-.4-.9-1.4-1.2-1.4-2.3 0-.8.7-1.2.5-1.9-.3-.7-1.2-.6-1.2-1.4 0-.9.4-1.7 1-2.1Z" />
      {/* Asia and Australia */}
      <path d="M17.6 4.4c1.7-.6 4 .1 4.8 1.3.6.9-.4 1.6-.3 2.5.1.8 1 1.4.5 2.1-.5.8-1.7.3-2.4.9-.6.5-.4 1.4-1.1 1.6-.6.2-1-.6-1.1-1.3-.2-.9-1-1.3-.9-2.2.1-.7.8-1.1.6-1.8-.2-.6-.9-.9-.9-1.6 0-.6.3-1.2.8-1.5Z" />
      <ellipse cx="21" cy="14" rx="1.4" ry=".9" />
    </g>
  );
}

/**
 * A small globe that turns: continents slide behind a round window, with a
 * soft shade on the right so it reads as a sphere. Still under reduced motion.
 */
function SpinningGlobe({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={className}>
      <defs>
        <clipPath id="hero-globe-clip">
          <circle cx="10" cy="10" r="8" />
        </clipPath>
        <radialGradient id="hero-globe-shade" cx="35%" cy="35%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity=".45" />
        </radialGradient>
      </defs>
      <circle cx="10" cy="10" r="8" fill="currentColor" fillOpacity=".12" />
      <g clipPath="url(#hero-globe-clip)">
        <g
          fill="currentColor"
          fillOpacity=".85"
          className="animate-globe-spin motion-reduce:animate-none"
        >
          <Land x={-2} />
          <Land x={22} />
        </g>
        <circle cx="10" cy="10" r="8" fill="url(#hero-globe-shade)" />
      </g>
      <circle
        cx="10"
        cy="10"
        r="8"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth=".8"
      />
    </svg>
  );
}

/** Opens in a new tab when the signal has a public source, plain text otherwise. */
function Source({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return <>{children}</>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="tap-target underline-offset-4 hover:underline"
    >
      {children}
    </a>
  );
}

/**
 * The hero's trust row under the subhead: Webflow partner badge, client
 * rating and reach. On phones the badge takes its own line and the other two
 * share the next; from 1024px all three sit on one line with hairlines between.
 */
export function HeroTrust() {
  const stars = Math.round(clientRating.rating);

  return (
    <ul
      aria-label="Why clients trust us"
      className="animate-blur-in text-small flex flex-wrap items-center justify-center gap-x-5 gap-y-3 [animation-delay:1100ms] lg:gap-x-0"
    >
      <li className="flex w-full justify-center lg:w-auto">
        <Source href={webflowPartner.profileUrl}>
          <span className="inline-flex h-9 items-center gap-2 rounded-full border border-white/15 bg-white/10 ps-2 pe-3.5 font-medium text-white backdrop-blur-md">
            <WebflowSeal className="size-5 shrink-0" />
            {webflowPartner.label}
          </span>
        </Source>
      </li>

      <li className="flex items-center gap-2 lg:before:mx-5 lg:before:h-4 lg:before:w-px lg:before:bg-white/25">
        <span
          role="img"
          aria-label={`Rated ${clientRating.rating} out of 5`}
          className="text-flamingo flex gap-0.5"
        >
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              weight="fill"
              aria-hidden
              className={i < stars ? "size-4" : "size-4 opacity-30"}
            />
          ))}
        </span>
        <span className="text-soft wrap-normal">{clientRating.label}</span>
      </li>

      <li className="text-soft flex items-center gap-2 wrap-normal lg:before:mx-5 lg:before:h-4 lg:before:w-px lg:before:bg-white/25">
        <SpinningGlobe className="size-[1.125rem] shrink-0 text-white/75" />
        {reach}
      </li>
    </ul>
  );
}
