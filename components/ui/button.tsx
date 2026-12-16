import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Ripple } from "@/components/ui/taut/ripple";
import { cn } from "@/lib/cn";

/**
 * primary   — scheme accent (near-black on light sections)
 * brand     — Flamingo; reserved for the single highest-priority CTA (navbar)
 * secondary — 5% tint
 * link      — text only
 */
type Variant = "primary" | "brand" | "secondary" | "link";
type Size = "md" | "sm";
type Tone = "light" | "dark";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  /** Use "dark" when the button sits on a dark section. */
  tone?: Tone;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  /** Square icon-only button; pass the icon as children and an aria-label. */
  iconOnly?: boolean;
  className?: string;
  children?: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type ButtonAsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, keyof BaseProps> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-sm font-medium whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

/**
 * Taut's tactile press (taut-ui.com, MIT): a ripple from the pointer, and the
 * corners tighten from 8px to 4px while held, springing back on release. The
 * spring is the Taut `linear()` curve (`ease-spring`, globals.css). Colour
 * still changes on hover the way it always has; reduced motion keeps the
 * colour changes and drops the radius spring (the ripple jumps to full size).
 */
const press =
  "transition-[color,background-color,border-radius] duration-250 ease-spring active:rounded-[4px] active:duration-100 motion-reduce:transition-colors";

/** Focus ring contrasts with the section behind the button, not its own text (white text gave a white ring on white). */
const rings: Record<Tone, string> = {
  light: "focus-visible:outline-neutral-darkest",
  dark: "focus-visible:outline-white",
};

const variants: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: "bg-accent text-white hover:bg-neutral-darker",
    brand: "bg-flamingo-dark text-white hover:bg-flamingo-darker",
    secondary: "bg-tint text-neutral-darkest hover:bg-tint-strong",
    link: "text-neutral-darkest hover:underline underline-offset-4",
  },
  dark: {
    primary: "bg-white text-neutral-darkest hover:bg-neutral-lightest",
    brand: "bg-flamingo-dark text-white hover:bg-flamingo-darker",
    secondary: "bg-white/10 text-white hover:bg-white/20",
    link: "text-white hover:underline underline-offset-4",
  },
};

/** Phones get 16px text and tighter padding, still 44px tall; desktop from md. */
const sizes: Record<Size, { text: string; icon: string }> = {
  md: {
    text: "px-5 py-2.5 text-small md:px-6 md:py-3 md:text-regular",
    icon: "size-11 text-small md:size-12 md:text-regular",
  },
  sm: {
    text: "px-4 py-2.5 text-small md:px-5 md:py-2 md:text-regular",
    icon: "size-11 text-small md:text-regular",
  },
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    tone = "light",
    iconLeft,
    iconRight,
    iconOnly = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    base,
    rings[tone],
    variants[tone][variant],
    variant === "link" ? "transition-colors" : press,
    variant === "link" ? "p-0" : iconOnly ? sizes[size].icon : sizes[size].text,
    className,
  );

  // Text links get no ripple: the press effect is for filled buttons.
  const content =
    variant === "link" ? (
      <>
        {iconLeft}
        {children}
        {iconRight}
      </>
    ) : (
      <>
        <Ripple hoverOpacity={0} />
        <span className="relative z-10 inline-flex items-center justify-center [gap:inherit]">
          {iconLeft}
          {children}
          {iconRight}
        </span>
      </>
    );

  if (typeof rest.href === "string") {
    const linkProps = rest as Omit<ButtonAsLink, keyof BaseProps>;
    return (
      <Link {...linkProps} className={classes}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {content}
    </button>
  );
}
