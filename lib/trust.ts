// Trust signals shown in the hero. Keep every line here true and checkable.

/**
 * Client rating shown as stars under the hero subhead.
 *
 * Plain text on purpose (founder's call): the stars don't link anywhere.
 * Backed by the client testimonials in data/testimonials.ts (all 5 stars).
 * Before launch, also collect them as public reviews (Google Business
 * Profile or Clutch) so the rating can be checked.
 */
export const clientRating: { rating: number; label: string } = {
  rating: 5,
  label: "5/5 client rating",
};

/** Webflow Certified Partner. `profileUrl`: the public Webflow partner profile, once it exists. */
export const webflowPartner: { label: string; profileUrl?: string } = {
  label: "Webflow Certified Partner",
};

/** Countries with live client sites (UK, Nigeria, Canada, US). */
export const reach = "Trusted in 4 countries";
