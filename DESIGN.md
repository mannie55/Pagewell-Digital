# Pagewell design system

How the Pagewell site looks and moves, and the rules for changing it. The values live in [`app/globals.css`](app/globals.css); this file explains what they are for. When the two disagree, the CSS wins: fix this file.

The look is Apple-minimal on the original Figma design system: lots of white, one accent colour (Flamingo), fills rather than outlines, and motion that is used on purpose rather than everywhere.

## Colour

### Scales

| Neutral (warm)     | Hex       | Flamingo            | Hex       | Ink (web apps) | Hex       |
| ------------------ | --------- | ------------------- | --------- | -------------- | --------- |
| `neutral-lightest` | `#f4f2ef` | `flamingo-lightest` | `#fef0e9` | `ink-lightest` | `#eef0f5` |
| `neutral-lighter`  | `#dcd8d3` | `flamingo-lighter`  | `#fde1d4` | `ink-lighter`  | `#d9dde8` |
| `neutral-light`    | `#b5afa9` | `flamingo-light`    | `#f89669` | `ink`          | `#17223b` |
| `neutral`          | `#77706a` | `flamingo`          | `#f56a2a` |                |           |
| `neutral-dark`     | `#4d4843` | `flamingo-dark`     | `#b54a1a` |                |           |
| `neutral-darker`   | `#1c1917` | `flamingo-darker`   | `#622a10` |                |           |
| `neutral-darkest`  | `#020202` | `flamingo-darkest`  | `#491f0c` |                |           |

Flamingo is the only accent: accent words, step numbers, icon tiles, the brand button, the address bar on phones (`#f56a2a`). The neutrals are warm-tinted (hue about 30°, very low chroma) so the greys sit with Flamingo; white stays white. **Ink** is the one supporting hue and belongs to the web-app line only: the Web app development cards (home and `/services`), the featured Clippifi card on the Work band, and the stat cards on product case studies. Ink is never an accent or a call to action. See "Colour direction" below for the reasoning and contrast figures.

### Roles

Use a role, not an opacity. `text-neutral-darkest/60` and friends are gone; don't bring them back.

| Role             | Job                                          | On light    | On dark   |
| ---------------- | -------------------------------------------- | ----------- | --------- |
| `text-muted`     | Secondary text: labels, captions, small body | darkest 60% | white 60% |
| `text-soft`      | Lead text: intros, subheads                  | darkest 70% | white 75% |
| `bg-tint`        | Quiet fill: pills, tags, secondary buttons   | darkest 5%  | white 10% |
| `bg-tint-strong` | Hover on a tint                              | darkest 10% | white 20% |

The roles read the colour scheme of the element they sit in:

- `.scheme-1` white, `.scheme-2` flamingo-lightest, `.scheme-3` neutral-lightest: light sections.
- `.scheme-dark`: a whole dark section (the Work bands). Sets the background and white text too.
- `.on-dark`: a dark card inside a light section (hero card, bento dark tiles, stats card, dark service cards). Flips the roles only; the card keeps its own background, and sets `text-white` itself if its children inherit text colour.

The roles are declared in `@theme inline` on purpose. A plain `@theme` alias resolves once at the page root, and dark cards then get dark text.

## Colour direction

A review of the palette against Figma's design-basics guides ([Color combinations](https://www.figma.com/resource-library/color-combinations/), [Color theory](https://www.figma.com/resource-library/color-theory/)). All of it is live (approved by the founder).

**What already works.** The site follows Figma's 60-30-10 rule almost by accident: about 60% white and light neutrals, 30% near-black (text, dark Work bands, primary buttons), 10% Flamingo. One warm accent on a quiet base is the "warm colour for calls to action" pattern Figma describes. Keep it: Flamingo stays the brand hue (it is in the logo and the address bar), and black stays the primary button.

**What doesn't.** Contrast. WCAG AA asks 4.5:1 for body text and 3:1 for large text (24px+, or 18.7px bold).

| Pair                                         | Ratio         | Verdict              |
| -------------------------------------------- | ------------- | -------------------- |
| White on Flamingo `#f56a2a`                  | 3.01:1        | Large text only      |
| Flamingo `#f56a2a` text on white             | 3.01:1        | Large text only      |
| Old flamingo-dark `#c45421` on `#fef0e9`     | 4.07:1        | Fails for small text |
| `neutral` `#808080` text on white            | 3.95:1        | Fails for small text |
| Black `#020202` on Flamingo                  | 6.89:1        | Passes               |
| flamingo-darkest `#491f0c` on Flamingo       | 4.70:1        | Passes               |
| `text-muted` (60% black) on white / scheme-2 | 5.66 / 5.47:1 | Passes               |

### 1. A darker flamingo-dark

`flamingo-dark` `#c45421` → **`#b54a1a`** (same hue, about 7% darker). It is the "Flamingo for text" shade: the contact form's answers, step numbers, icons, the brand button and the brand badge.

| On                          | Before | After      |
| --------------------------- | ------ | ---------- |
| White                       | 4.53:1 | **5.30:1** |
| flamingo-lightest `#fef0e9` | 4.07:1 | **4.76:1** |
| White text on it (button)   | 4.53:1 | **5.30:1** |

### 2. Text rules for Flamingo

- Flamingo `#f56a2a` is a fill and a display colour (big serif numbers, accent words at heading size, icon tiles). Below 24px, use `flamingo-dark`.
- White text never sits on bright Flamingo `#f56a2a` below 24px (3.01:1). On a Flamingo fill, small text is black `#020202` (6.89:1) or `flamingo-darkest` (4.70:1). White small text needs `flamingo-dark` or darker behind it: the CTA card is `flamingo-dark` with the liquid video multiplied in and a darker wash, so its white line reads at 5.3:1 or better.
- For small text, use `text-muted`, not `text-neutral`. The warm `neutral` `#77706a` passes on white (4.87:1) but only 4.36:1 on `neutral-lightest`, so it is for large text there (the process step numbers).

### 3. Warm neutrals

Figma's orange combinations pair orange with cream and brown neutrals ("Burnt sienna" `#E35336` + `#F5F5DC`, "Spiced chai" `#D47E30` + `#FDFBD4`), never with blue-grey. Our neutrals are pure grey, which reads slightly cold next to Flamingo. A faint warm tint (hue about 30°, very low chroma) keeps the Apple-minimal look but makes the orange feel part of the family:

| Token              | Was       | Now       | Note                                    |
| ------------------ | --------- | --------- | --------------------------------------- |
| `neutral-lightest` | `#f2f2f2` | `#f4f2ef` | scheme-3 background; black on it 18.6:1 |
| `neutral-lighter`  | `#d9d9d9` | `#dcd8d3` |                                         |
| `neutral-light`    | `#b3b3b3` | `#b5afa9` |                                         |
| `neutral`          | `#808080` | `#77706a` | now 4.87:1 on white, so usable as text  |
| `neutral-dark`     | `#4d4d4d` | `#4d4843` | 9.04:1 on white                         |
| `neutral-darker`   | `#1b1b1b` | `#1c1917` | dark Work bands; Flamingo on it 5.81:1  |
| `neutral-darkest`  | `#020202` | keep      | text stays near-black                   |

White stays white. The halftone seam (`seam-dots.svg`, generated by `scripts/seam-dots-svg.mjs`) and the `ProjectMedia` backdrop use `#1c1917` to match the dark bands.

### 4. One supporting hue: Ink `#17223b`

Figma's strongest pairing for orange is its complement, blue ("Glowing horizon" `#FF7E42` + `#4272FF`), and it notes that cool blues read as trust and professionalism. A saturated blue would compete with Flamingo, so Ink is a deep navy that behaves like a neutral:

- **Ink `#17223b`**: white on it 15.8:1, Flamingo on it 5.25:1, `flamingo-light` `#f89669` on it 7.2:1.
- **Where**: the web-app line only, so websites stay Flamingo-and-black and lead, and web apps get their own quieter voice. Today: the home Web app development card (`bg-ink`, its background picture screened onto it so the blacks turn navy), the `/services` web-app card (`bg-ink-lightest`, Ink icon tile and badge), the featured Clippifi card on the Work band, and the stat cards on product case studies. Email marketing stays inside the Flamingo family.
- **Budget**: Ink counts toward the 30%, never the 10%. Flamingo remains the only accent and the only call-to-action colour.
- Rejected alternative: teal (`#069494` family from Figma's "Retro sunset"/"Tropical punch"). It is pretty with burnt orange, but Flamingo on a dark teal is only 3.97:1 and it reads playful rather than enterprise.

### 5. Principles behind it (Figma design basics)

- **60-30-10**: neutral base, dark secondary, one accent. Every new colour has to name which of the three it belongs to.
- **Contrast is the first test**: 4.5:1 body, 3:1 large; check the colour on each surface it sits on, not only on white.
- **Harmony by temperature**: tint the neutrals toward the accent's temperature instead of adding more hues.
- **Complementary for meaning, not decoration**: the one cool colour (Ink) marks one product line, so it carries information.
- **Hierarchy and consistency** (UI/UX principles): one primary button colour (black), one accent (Flamingo), roles instead of raw colours (`text-muted`, `bg-tint`).

## Type

Instrument Sans for everything. Instrument Serif for the one accent word in a headline (italic, `accent-serif`) and for the big stat numbers.

| Token        | 375px | 1440px and up | Line height |
| ------------ | ----- | ------------- | ----------- |
| `heading-h1` | 40px  | 84px          | 1.1         |
| `heading-h2` | 34px  | 60px          | 1.1         |
| `heading-h3` | 28px  | 48px          | 1.1         |
| `heading-h4` | 22px  | 40px          | 1.1         |
| `heading-h5` | 20px  | 32px          | 1.1         |
| `heading-h6` | 18px  | 26px          | 1.1         |

Headings scale smoothly between 375px and 1440px with `clamp(min, a + b, max)`, where `b = (max − min) / 1065px` (written in `vw`) and `a = min − 375px · b` (written in `rem`, so text still grows with browser zoom). There is no jump at a breakpoint. The hero H1 and page H1s use the `heading-h2` size.

Body text: `text-tiny` 12px, `text-small` 16px, `text-regular` 18px, `text-medium` 20px, `text-large` 26px, all at line-height 1.5. Headlines use `text-balance`; paragraphs get `text-wrap: pretty` from the base layer.

## Layout and spacing

- **Page container** (`container-page`): max 1520px wide, 16px side gutter on phones, 32px from 768px. The hero card and nav use the same 16px inset on phones.
- **Section rhythm**: 56px top and bottom on phones (`py-14`), 80–112px from 768px (`md:py-20` to `md:py-28`).
- **Cards**: 16px padding on phones (`p-4`), 24–40px from 768px. Radius 8px everywhere (`rounded-sm`, `-md`, `-lg` are all 8px).
- **Section header** (`section-header`): label, heading and intro 16px apart. Used by every home section and `PageHeader`; the home About stage keeps its own spacing for its choreography.
- **Long words**: the body wraps over-long words (`overflow-wrap: break-word`). A domain or email inside a flex row adds `wrap-anywhere`. Tiny fixed labels (illustration nodes, stat labels) use `wrap-normal` so they never split mid-word.
- **Tap targets**: small links add `tap-target`, which makes them at least 44 × 44px on touch screens and leaves mouse layouts alone.
- **Widths to check**: 350px (small phone), 768px (tablet), 1440px (desktop).

## Components

| Component                    | File                                                               | Rules                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                     | `components/ui/button.tsx`                                         | `primary` (black on light, white on dark; "Contact us" everywhere), `secondary` (tint), `link`. `brand` (Flamingo) exists but is unused: keep the primary action black. Pass `tone="dark"` on dark sections so the focus ring shows. On phones buttons drop to 16px text and tighter padding, still 44px tall. Taut press: a ripple from the pointer and corners tightening 8px → 4px while held, springing back (`ease-spring`). Text links get neither. |
| `Tag`                        | `components/ui/tag.tsx`                                            | `as="p" muted` for a section label: plain grey text, no fill. Default for a card chip: a fully round pill on `bg-tint` (Taut Badge shape). Both turn light on dark surfaces by themselves.                                                                                                                                                                                                                                                                |
| `RevealHeading`              | `components/ui/reveal-heading.tsx`                                 | `effect="fade"` by default; `"words"` only where Motion allows; `"none"` for card titles.                                                                                                                                                                                                                                                                                                                                                                 |
| `RevealOnScroll`             | `components/ui/reveal-on-scroll.tsx`                               | Blocks rise 20px into place once, no blur.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `PageHeader`                 | `components/layout/page-header.tsx`                                | Breadcrumbs, label, the page's one H1, intro, "Contact us" (caught by the nav).                                                                                                                                                                                                                                                                                                                                                                           |
| `CtaBand` + `CardVideo`      | `components/sections/cta-band.tsx`, `components/ui/card-video.tsx` | The Flamingo card that closes inner pages, liquid video in multiply.                                                                                                                                                                                                                                                                                                                                                                                      |
| `ProjectMedia`               | `components/sections/project-media.tsx`                            | Client screenshot framed on a blurred backdrop in that client's accent.                                                                                                                                                                                                                                                                                                                                                                                   |
| `HeroVideo`                  | `components/sections/hero-video.tsx`                               | Desktop and mobile cuts by screen width.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `ScreenColumns`              | `components/sections/screen-columns.tsx`                           | Our client landing pages drifting in two columns, as decoration in the bento.                                                                                                                                                                                                                                                                                                                                                                             |
| Taut UI                      | `components/ui/taut/`                                              | Taut UI (taut-ui.com, MIT, on Base UI) restyled onto our tokens: `Accordion` (both FAQs; every answer stays in the server HTML, one open at a time, FAQPage JSON-LD kept), `Avatar` (testimonials), `Ripple` (buttons, slider arrows, send), `Badge`, `Tabs`, `Tooltip`, `Switch`, `Card`, `Separator`, `morph`. Taut supplies the behaviour and the press feel; our tokens supply the look (8px radius, tints, Flamingo). All shown on `/styleguide`.    |
| `SentenceForm`               | `components/ui/sentence-form.tsx`                                  | The contact form written as a sentence. Choices come from `data/services.ts`, passed in by the server.                                                                                                                                                                                                                                                                                                                                                    |
| `ServiceIcon`                | `components/ui/service-icon.tsx`                                   | Phosphor fill icons for services.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `BottomBlur`, `SmoothScroll` | `components/ui/`                                                   | Soft blur along the bottom of the viewport; Lenis wheel smoothing (off under reduced motion).                                                                                                                                                                                                                                                                                                                                                             |

## Motion

- **Section headings** fade up 10px once (`effect="fade"`).
- **Word-by-word blur** is for a few lines visitors must see: the hero H1, the bento headline ("Your website isn't broken. It's invisible."), the home contact heading, and the home About stage, which keeps its full staged choreography. Ask before adding another.
- **Press feel (Taut)**: pressable things ripple from the pointer and tighten their corners while held, then spring back on `ease-spring` (Taut's `linear()` spring, about 1.5% overshoot). The FAQ's open question lifts away from its neighbours and rounds out on the same spring. Reduced motion keeps colour changes only.
- **Card titles** don't animate (`effect="none"`). Body copy never animates.
- **Word-split text stays accessible**: `splitForReveal` (`lib/split-words.tsx`) hides the word boxes from screen readers and gives them the sentence: `aria-label` on a heading, visually hidden text on a paragraph.
- **Reduced motion**: everything shows at once, videos show their posters, the landing-page columns and illustration loops stop, Lenis stays off.
- **Phones (below 768px)**: no scroll-in reveals at all. Blocks, headings, word-by-word lines and work screenshots are simply there when you reach them, and the stat numbers show without the counter roll; waiting for them felt slow on a small screen. The hero's opening line still plays on load.

## Motifs

- **Halftone seam** between sections: `public/images/seam-dots.svg`, generated by `scripts/seam-dots-svg.mjs`, placed with `SectionSeam`.
- **Dot field**: a 16px grid of soft dots, masked so it fades out (hero, bento dark card).
- **Flamingo glow** rising behind the hero buttons.
- **Hero notch**: a white tab cut 60px into the bottom of the hero card, with curved fillets, holding "Contact us" and "Our services".

## Calls to action

- **"Contact us"** is the primary action everywhere and goes to `/contact`. The nav catches the page's own button as you scroll.
- **"Get a free audit"** appears only where the audit is the point (the bento's orange tile) and also goes to `/contact`. The promise is "three written findings within a few working days".
- **No prices** anywhere on the site.

## Video

- **Hero**: WebM desktop cut (about 2.7 MB) and mobile cut (about 0.7 MB), each with a poster. Plays only while on screen.
- **CTA cards**: one liquid loop (about 0.8 MB) shared by every Flamingo CTA card. Mounts only when the card is near the viewport.
- Every video shows its poster under reduced motion or Data Saver, and is decorative (the text on top carries the meaning). Older Safari, which can't play WebM, shows the poster.

## Browser surfaces

Selected text is flamingo-lighter (flamingo-dark with white text on dark surfaces), the typing caret is flamingo-dark, the scrollbar is thin and neutral, and `theme-color` paints the phone address bar `#f56a2a`.

## Checking a change

`npm run test:e2e` builds the site and runs the Playwright suite:

- `desktop-look`: full-page pictures of seven pages at 1440px. Re-take one only in the commit that changes that page on purpose, after reviewing the diff.
- `mobile-layout`: no page scrolls sideways at 350px or 768px.
- `routes`, `contact`, `headings`: status codes, the 404, home card links, the contact form and email, and accessible heading names.

Animation timing (the hero words, the About stage) isn't covered by the pictures: check it by eye with motion on.
