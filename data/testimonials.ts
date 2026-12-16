import type { StaticImageData } from "next/image";
import sf from "@/public/images/testimonials/sf.jpg";
import shane from "@/public/images/testimonials/shane.jpg";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** 1–5 */
  rating: number;
  /** Client headshot; without one the card shows the Pagewell symbol. */
  photo?: StaticImageData;
};

// Client testimonials supplied by the founder (2026-12-16).
export const testimonials: Testimonial[] = [
  {
    quote:
      "Pagewell’s dedication and availability are impressive, and the team works as an extension of ours.",
    name: "Shane",
    role: "Founder, Elite Learning Innovations (UK)",
    rating: 5,
    photo: shane,
  },
  {
    quote:
      "Pagewell has delivered exceptionally and professionally every time, and we’re 100% satisfied.",
    name: "SF",
    role: "Graphic Designer, Design & Technology Firm",
    rating: 5,
    photo: sf,
  },
  {
    quote:
      "Thanks to Pagewell, our site finally scales with us. The component-based system and clear documentation mean our marketing team can spin up new pages in hours. I’d recommend them to any tech company that wants to move fast without compromising on quality.",
    name: "Adewale Johnson",
    role: "CEO, Wayfinder Logistics",
    rating: 5,
  },
];
