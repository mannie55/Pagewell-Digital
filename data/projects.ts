import type { StaticImageData } from "next/image";
import clippifi from "@/public/images/work/clippifi.jpg";
import clippifiBrandAnalytics from "@/public/images/work/clippifi-brand-analytics.jpg";
import clippifiBrandHome from "@/public/images/work/clippifi-brand-home.jpg";
import clippifiCreatorAnalytics from "@/public/images/work/clippifi-creator-analytics.jpg";
import clippifiCreatorDiscover from "@/public/images/work/clippifi-creator-discover.jpg";
import clippifiCreatorSubmissions from "@/public/images/work/clippifi-creator-submissions.jpg";
import deultimateVentures from "@/public/images/work/deultimate-ventures.jpg";
import domesticStaffingHub from "@/public/images/work/domestic-staffing-hub.jpg";
import eliteLearningInnovations from "@/public/images/work/elite-learning-innovations.jpg";
import zomariLuxeCleaning from "@/public/images/work/zomari-luxe-cleaning.jpg";

export type ProjectType = "Website" | "Web app";
export type ProjectStatus = "Live" | "In private beta";

/** A short bold lead-in and one or two sentences after it. */
export type Point = { title: string; body: string };

/** A number (or short value) and what it counts. Scope facts only, never results we can't show. */
export type Stat = { value: string; label: string };

export type Screen = {
  /** Tab label, e.g. "Landing page". */
  label: string;
  image: StaticImageData;
  alt: string;
  /** A phone screen is shown in a narrow frame. */
  device?: "desktop" | "mobile";
};

export type Project = {
  slug: string;
  name: string;
  type: ProjectType;
  status: ProjectStatus;
  /** One line on what we did. Shown on the card and as the case study's intro. */
  summary: string;
  /** The case study's H1: what the work achieves, in plain words. Falls back to the name. */
  headline?: string;
  services: string[];
  image: StaticImageData;
  imageAlt: string;
  /** The live site. */
  url: string;
  market: string;
  industry: string;
  year?: number;
  /** The client site's own accent; tints the card backdrop. */
  accent: string;
  /** Logo shown on the featured card, from public/. */
  logo?: string;
  /** What the business does and what the website is for. Facts only, no invented results. */
  overview: string;
  /** What the website does for the business, as visitors see it. */
  built: string[];
  /** Tech used, as chips. */
  stack?: string[];
  challenge?: Point[];
  approach?: Point[];
  solution?: {
    /** The stack in layers, e.g. Frontend / API / Data. */
    tiers?: { name: string; items: string[] }[];
    /** What the product does, grouped by who uses it. */
    features?: { title: string; items: string[] }[];
  };
  stats?: Stat[];
  /** More screens, shown in tabs on the case study. */
  screens?: Screen[];
  testimonial?: { quote: string; name: string; role: string };
};

// Live client builds, screenshotted from each homepage on 2026-11-25.
// Every fact below is visible on the live site; no results are claimed until we can measure them.
// Stats are scope facts (pages, services, platforms), never traffic, leads or revenue.
// CONSENT: confirm each client is happy to be named and shown before this deploys.
// FEDTC (US) is also a client; left out here because its homepage is the weakest visually.
export const projects: Project[] = [
  // Clippifi: the public landing page of clippifi.com (2026-12-16) and app
  // screens supplied by the founder. The app screens show sample data, so
  // their numbers are never quoted as results. In private beta; no usage
  // numbers until it launches.
  {
    slug: "clippifi",
    name: "Clippifi",
    type: "Web app",
    status: "In private beta",
    year: 2026,
    summary:
      "A two-sided marketplace web app where brands fund campaigns and creators get paid for every verified view.",
    headline: "A creator marketplace that pays for every verified view",
    services: ["Product design", "Web app development", "Design system"],
    image: clippifiBrandHome,
    imageAlt:
      "Clippifi brand dashboard: performance cards for views, spend, eCPM and free views, a budget bar, clips that need attention, top clips and top clippers",
    url: "https://clippifi.com/",
    market: "Global",
    industry: "Creator economy",
    accent: "#e9c63b",
    logo: "/images/work/clippifi-symbol-gradient.svg",
    overview:
      "Clippifi is a clipping and UGC campaign marketplace. Brands launch a campaign and set a rate per 1,000 views; creators post clips on TikTok, Instagram and YouTube and submit the link; Clippifi checks each clip, counts its verified views and pays out. We designed and built the product end to end, from the design system to the database.",
    built: [
      "A brand dashboard: campaign wizard, budgets, clip review and analytics",
      "A creator side: discover campaigns, submit clips, track earnings, withdraw",
      "View verification and payouts per platform",
      "Private beta access with a waitlist and an admin view",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Postgres",
      "Drizzle",
      "Better Auth",
      "Hono",
      "Zod",
      "TanStack Query",
      "Sentry",
      "Vercel",
    ],
    challenge: [
      {
        title: "Trust on both sides.",
        body: "Brands need proof they only pay for real views. Creators need to know the money will arrive. The product has to earn both at once.",
      },
      {
        title: "Three platforms, one set of rules.",
        body: "TikTok, Instagram and YouTube count views differently, so every campaign needs fair terms for each platform.",
      },
      {
        title: "Numbers that always add up.",
        body: "Budget, spend, earnings and payouts are shown to two audiences. Every figure has to reconcile, everywhere.",
      },
    ],
    approach: [
      {
        title: "Design first, on sample data.",
        body: "Every screen on both sides was designed and clickable before the money code was written.",
      },
      {
        title: "Patterns people already know.",
        body: "Campaign rails, status tabs and earnings timelines from proven marketplaces, with a calm, serious finish.",
      },
      {
        title: "One account, two modes.",
        body: "A single sign-in switches between creator and brand, so one codebase serves both sides.",
      },
      {
        title: "Ship in slices.",
        body: "The creator side went to invited testers first; each feature ships only once it's finished and tried.",
      },
    ],
    solution: {
      tiers: [
        {
          name: "Frontend",
          items: ["Next.js 16", "React 19", "Tailwind CSS 4", "TanStack Query"],
        },
        { name: "API and auth", items: ["Hono", "Zod", "Better Auth"] },
        {
          name: "Data and operations",
          items: ["Postgres (Neon)", "Drizzle ORM", "Sentry", "Vercel"],
        },
      ],
      features: [
        {
          title: "For brands",
          items: [
            "A home that leads with what needs attention",
            "Budget left, and how many days it lasts",
            "Analytics: views, spend, eCPM and engagement",
            "Clip results and a top-creator leaderboard",
          ],
        },
        {
          title: "For creators",
          items: [
            "Discover campaigns: clipping, UGC, sound, logo",
            "Submissions with a live status for every clip",
            "Analytics on views and earnings per clip",
            "Earnings and withdrawals to a bank",
          ],
        },
        {
          title: "Under the hood",
          items: [
            "Clip ownership checks via connected accounts",
            "View counts tracked per platform",
            "Payout rounds with a short fraud hold",
            "Invite-only beta, waitlist and admin",
          ],
        },
      ],
    },
    stats: [
      { value: "2", label: "Sides of the marketplace, one account" },
      { value: "3", label: "Platforms: TikTok, Instagram, YouTube" },
      { value: "4", label: "Campaign types: clipping, UGC, sound, logo" },
      { value: "CPM", label: "Brands pay per 1,000 verified views" },
    ],
    screens: [
      {
        label: "Brand analytics",
        image: clippifiBrandAnalytics,
        alt: "Brand analytics: views, spend, eCPM, CPM and engagement cards, budget pace, a daily views chart and clip results by status",
      },
      {
        label: "Discover",
        image: clippifiCreatorDiscover,
        alt: "Creator Discover page: a featured UGC campaign with its rate per 1,000 views, campaign type filters and a beginner-friendly rail",
      },
      {
        label: "Submissions",
        image: clippifiCreatorSubmissions,
        alt: "Creator submissions: clip cards with statuses such as earning, in review, rejected and finished, with views and earnings",
      },
      {
        label: "Creator analytics",
        image: clippifiCreatorAnalytics,
        alt: "Creator analytics: views, earnings, clips sent and approved, a daily views chart and top clips",
      },
      {
        label: "Landing page",
        image: clippifi,
        alt: "Clippifi landing page with the headline “Real views. Real pay.” and the waitlist form",
      },
    ],
  },
  {
    slug: "elite-learning-innovations",
    name: "Elite Learning Innovations",
    type: "Website",
    status: "Live",
    summary:
      "A tutoring website for UK families, built to turn visits into free consultations and trial lessons.",
    headline:
      "A tutoring website that leads every parent to a free consultation",
    services: ["Web design", "Development"],
    image: eliteLearningInnovations,
    imageAlt:
      "Elite Learning Innovations homepage: a student studying beside the headline “Support that builds real confidence”",
    url: "https://elitelearninginnovations.co.uk/",
    market: "United Kingdom",
    industry: "Online tutoring",
    accent: "#e4572e",
    overview:
      "Elite Learning Innovations offers personalised online tutoring for primary and secondary students across the UK, from SATs and the 11+ to GCSE and A Level. The website introduces their approach to parents and leads every visit to one next step: a free consultation or a trial lesson.",
    built: [
      "A homepage that leads with what parents want: confident, well-prepared children",
      "A page for each stage of school, from primary to A Level",
      "Free consultation and trial lesson buttons throughout",
      "WhatsApp chat for quick questions",
      "Safeguarding, privacy and terms pages parents look for",
    ],
    challenge: [
      {
        title: "Parents compare carefully.",
        body: "Families choosing a tutor want to see the approach, the stages covered and the safeguarding before they reach out.",
      },
      {
        title: "One clear next step.",
        body: "Every page needed to end at the same place: a free consultation or a trial lesson.",
      },
    ],
    stats: [
      { value: "Primary–A Level", label: "Every stage of school covered" },
      { value: "2", label: "Ways to start: consultation or trial lesson" },
    ],
  },
  {
    slug: "domestic-staffing-hub",
    name: "Domestic Staffing Hub",
    type: "Website",
    status: "Live",
    summary:
      "Staff requests, WhatsApp chat and a job-application path for a domestic staffing agency in Warri, Nigeria.",
    headline: "One website for the families who hire and the staff who apply",
    services: ["Web design", "Development", "Lead capture"],
    image: domesticStaffingHub,
    imageAlt:
      "Domestic Staffing Hub homepage with Request Staff and Chat on WhatsApp buttons beside photos of carers and household staff",
    url: "https://www.domesticstaffinghub.com/",
    market: "Nigeria",
    industry: "Domestic staffing",
    accent: "#1e3a8a",
    overview:
      "Domestic Staffing Hub places chefs, drivers, home tutors, nannies, caregivers and housekeepers with homes and businesses in Warri, Nigeria. The website serves both sides of the business: families request staff in a few taps, and job seekers apply to join.",
    built: [
      "A staff request form that starts from the service a family needs",
      "WhatsApp chat for every service",
      "A separate path for job seekers to apply",
      "A page for each staffing service",
      "A photo gallery",
    ],
    challenge: [
      {
        title: "Two audiences, one site.",
        body: "Families looking for staff and people looking for work both arrive at the same homepage.",
      },
      {
        title: "Quick, familiar contact.",
        body: "Visitors expect to start on WhatsApp, so every service needed a direct line.",
      },
    ],
    stats: [
      { value: "6", label: "Staffing services, each with its own page" },
      { value: "2", label: "Paths: request staff or apply for work" },
    ],
  },
  {
    slug: "zomari-luxe-cleaning",
    name: "Zomari Luxe Cleaning",
    type: "Website",
    status: "Live",
    summary:
      "Online booking and instant quotes for a cleaning company in Calgary, Canada.",
    headline:
      "Online booking for a Calgary cleaning company, no phone call needed",
    services: ["Web design", "Development", "Online booking"],
    image: zomariLuxeCleaning,
    imageAlt:
      "Zomari Luxe Cleaning homepage with a Book Now button beside a photo of a freshly cleaned living room",
    url: "https://zomariluxecleaning.com/",
    market: "Canada",
    industry: "Residential & commercial cleaning",
    accent: "#0ea5b7",
    overview:
      "Zomari Luxe Cleaning offers residential, commercial, deep, Airbnb and move-in/out cleaning in Calgary, with eco-friendly options. The website turns interest into bookings: visitors pick a service and book, or ask for a quote, without picking up the phone.",
    built: [
      "Online booking that starts from the service a visitor picked",
      "A quote request form",
      "A page for each type of clean",
      "A careers page for recruiting cleaners",
      "FAQs that answer the usual questions before they're asked",
    ],
    challenge: [
      {
        title: "Booking without the back-and-forth.",
        body: "Visitors should be able to pick a clean and book it, or get a quote, in one visit.",
      },
      {
        title: "Hiring as well as selling.",
        body: "The same site also needed to recruit cleaners.",
      },
    ],
    stats: [
      { value: "5", label: "Types of clean, each with its own page" },
      { value: "2", label: "Ways in: book now or request a quote" },
    ],
  },
  {
    slug: "deultimate-ventures",
    name: "DeUltimate Ventures",
    type: "Website",
    status: "Live",
    summary:
      "One clear home for a UK firm’s property, cleaning and education services.",
    headline: "Three divisions, one clear and professional home",
    services: ["Web design", "Development"],
    image: deultimateVentures,
    imageAlt:
      "DeUltimate Ventures homepage: the headline “Multi service delivery with standards you can trust” beside a contact card",
    url: "https://www.deultimateventures.co.uk/",
    market: "United Kingdom",
    industry: "Property, cleaning & education",
    accent: "#2563eb",
    overview:
      "DeUltimate Ventures is a UK company working across property management, professional cleaning and education consultancy. The website gives three different services one clear, professional home, with a direct line to the team on the first screen.",
    built: [
      "One page that explains three divisions without mixing them up",
      "Email, phone and WhatsApp on the first screen",
      "A consultation request as the main next step",
      "A clear service area: England and Wales",
    ],
    challenge: [
      {
        title: "Three businesses under one name.",
        body: "Property, cleaning and education each needed to read clearly without blurring into one another.",
      },
      {
        title: "Contact on the first screen.",
        body: "Visitors should be able to reach the team without scrolling.",
      },
    ],
    stats: [
      { value: "3", label: "Divisions on one clear site" },
      { value: "3", label: "Ways to reach the team on the first screen" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The web apps lead; websites follow in their listed order. */
export const featuredProject = projects.find((p) => p.type === "Web app");
export const websiteProjects = projects.filter((p) => p.type === "Website");

/**
 * Truthful portfolio facts for the Work page. No count of live builds (founder,
 * 2026-12-16): countries cover all client sites, FEDTC (US) included.
 */
export const portfolioFacts: Stat[] = [
  { value: "4", label: "Countries: UK, Nigeria, Canada, US" },
  { value: "1", label: "Marketplace web app in private beta" },
  { value: "3", label: "Social platforms Clippifi tracks" },
];
