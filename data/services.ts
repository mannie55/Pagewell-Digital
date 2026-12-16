// Service pages. One page per service, each aimed at one search. No prices:
// every page ends in the free audit. Keep claims to what we control.
//
// Websites are the headline, web apps the second service line, and the rest
// grow a site that already exists. `line` sets that order on /services, the
// home bento and the footer.

export type ServiceIcon =
  | "browser"
  | "app"
  | "search"
  | "map"
  | "sparkle"
  | "link"
  | "megaphone"
  | "cursor"
  | "envelope";

export type ServiceLine = "websites" | "web-apps" | "growth";

export const serviceLines: { id: ServiceLine; label: string }[] = [
  { id: "websites", label: "Websites" },
  { id: "web-apps", label: "Web apps" },
  { id: "growth", label: "Growth" },
];

export type Service = {
  slug: string;
  /** Which service line it belongs to: websites lead, web apps second. */
  line: ServiceLine;
  name: string;
  icon: ServiceIcon;
  /** One line for cards and the meta description. */
  short: string;
  /** How the contact form offers it: "We'd like help with ___". */
  formLabel: string;
  /** The page's h1. */
  title: string;
  intro: string;
  /** Three complaints in the owner's words. */
  symptoms: [string, string, string];
  whatWeDo: string[];
  steps: { title: string; time: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-design",
    line: "websites",
    name: "Website design & development",
    icon: "browser",
    short:
      "Fast, clear websites your team can update, built to rank from day one.",
    formLabel: "a new website",
    title: "Websites built to be found and chosen",
    intro:
      "A fast, clear website your team can update, built from day one to rank on Google and turn visitors into enquiries.",
    symptoms: [
      "Our site looks dated next to competitors.",
      "Only a developer can change anything.",
      "It’s slow on phones.",
    ],
    whatWeDo: [
      "Strategy first: who it’s for, what they search, what you want them to do",
      "Design in your brand, built in Webflow, WordPress, Shopify or Next.js",
      "Technical SEO from launch: speed, structure, schema and sitemap",
      "Tracking for calls, forms and WhatsApp clicks",
      "A CMS your team can use without us",
    ],
    steps: [
      { title: "Audit and plan", time: "Week 1" },
      { title: "Design", time: "Weeks 2–3" },
      { title: "Build", time: "Weeks 3–5" },
      { title: "Launch and handover", time: "Week 6" },
    ],
    faqs: [
      {
        q: "Which platform will you use?",
        a: "The one that fits what the site needs to do: Webflow for design-led marketing sites, WordPress for content-heavy sites, Shopify for stores and Next.js for custom builds. We recommend one after the audit.",
      },
      {
        q: "Can you redesign our current site?",
        a: "Yes. We keep the pages and content that already bring visitors, and set up redirects so you keep the search visibility you’ve earned.",
      },
      {
        q: "How much does a website cost?",
        a: "It depends on pages, features and platform. After the free audit you get a fixed written quote, and nothing starts until you approve it.",
      },
    ],
  },
  {
    slug: "web-app-development",
    line: "web-apps",
    name: "Web app development",
    icon: "app",
    short:
      "Custom web apps, SaaS products, portals and dashboards, from first design to launch.",
    formLabel: "a web app",
    title: "Web apps built to launch, not just to demo",
    intro:
      "When a website isn’t enough, we design and build the product itself: SaaS platforms, marketplaces, client portals and internal dashboards, on Next.js, React, TypeScript and Postgres.",
    symptoms: [
      "We run the business on spreadsheets and email.",
      "Our idea needs more than a website.",
      "The last build stalled before launch.",
    ],
    whatWeDo: [
      "Product design first: the users, the flows and what version one must do",
      "Built on Next.js, React, TypeScript and Postgres",
      "Sign-in, roles, payments and an admin area your team can run",
      "Integrations with the tools you already use",
      "Launch, hosting and monitoring, with code you own",
    ],
    steps: [
      { title: "Scope and plan", time: "Weeks 1–2" },
      { title: "Design the flows", time: "Weeks 2–4" },
      { title: "Build in stages", time: "Every two weeks" },
      { title: "Launch and support", time: "When version one is ready" },
    ],
    faqs: [
      {
        q: "What kind of web apps do you build?",
        a: "Products people log into: SaaS tools, marketplaces, booking and membership platforms, client portals and dashboards. We’re building Clippifi now, a marketplace where brands pay creators for short-form clips, and you can read how in our work.",
      },
      {
        q: "Do we own the code?",
        a: "Yes. The code, the database and the accounts are yours from day one, so you’re never locked in to us.",
      },
      {
        q: "How much does a web app cost?",
        a: "It depends on what version one has to do. We scope it with you first, then send a fixed written quote for each stage, and nothing starts until you approve it.",
      },
    ],
  },
  {
    slug: "seo",
    line: "growth",
    name: "SEO",
    icon: "search",
    short: "Get found on Google by people searching for exactly what you sell.",
    formLabel: "SEO",
    title: "SEO that gets you found by people ready to buy",
    intro:
      "We find what your customers type into Google, then make your website the best answer: technical fixes, the right pages and content that earns its place.",
    symptoms: [
      "We don’t show up for what we sell.",
      "Traffic comes, but from the wrong searches.",
      "A competitor with a worse site outranks us.",
    ],
    whatWeDo: [
      "Keyword research based on what buyers actually search",
      "Technical fixes: speed, indexing, structure and schema",
      "Service and location pages that each target one search",
      "Monthly content that answers buyer questions",
      "A one-page monthly report in plain English",
    ],
    steps: [
      { title: "Audit", time: "Week 1" },
      { title: "Fix the foundations", time: "Weeks 2–4" },
      { title: "Publish and improve", time: "Every month" },
      { title: "Report", time: "Every month" },
    ],
    faqs: [
      {
        q: "How long does SEO take?",
        a: "Most sites see movement in 60 to 90 days, which is why we work in three-month minimums. Technical fixes can show sooner.",
      },
      {
        q: "Can you guarantee first place on Google?",
        a: "No one honestly can. We guarantee the work: every deliverable listed for the month, or that month is free.",
      },
      {
        q: "Do you work on sites you didn’t build?",
        a: "Yes, on any platform you can give us access to.",
      },
    ],
  },
  {
    slug: "local-seo",
    line: "growth",
    name: "Local SEO",
    icon: "map",
    short:
      "Show up in Google Maps and local results when nearby customers search.",
    formLabel: "local SEO",
    title: "Show up when locals search near them",
    intro:
      "We get your business into Google Maps and local results: a complete Google Business Profile, steady reviews and the same details everywhere you’re listed.",
    symptoms: [
      "We’re not in the map results.",
      "Competitors have more reviews.",
      "Our address and hours are wrong online.",
    ],
    whatWeDo: [
      "Google Business Profile set up and managed: photos, posts, services and Q&A",
      "A simple way to ask happy customers for reviews",
      "Local directory listings with matching details",
      "Location pages for each area you serve",
      "Call and direction tracking",
    ],
    steps: [
      { title: "Audit your listings", time: "Week 1" },
      { title: "Fix and complete them", time: "Weeks 2–3" },
      { title: "Build reviews", time: "Every month" },
      { title: "Report", time: "Every month" },
    ],
    faqs: [
      {
        q: "Do I need a physical address?",
        a: "No. Service-area businesses can show in local results without a public address.",
      },
      {
        q: "How do reviews help?",
        a: "The number, rating and freshness of reviews all affect who Google shows first, and they’re what customers compare.",
      },
      {
        q: "Which areas can you cover?",
        a: "Any town or city you genuinely serve, in the UK, Nigeria or elsewhere.",
      },
    ],
  },
  {
    slug: "ai-search",
    line: "growth",
    name: "AI search optimisation",
    icon: "sparkle",
    short:
      "Get your business recommended in ChatGPT, Google AI Overviews and Perplexity.",
    formLabel: "AI search",
    title: "Get recommended in AI answers",
    intro:
      "More people ask ChatGPT, Google’s AI Overviews and Perplexity who to hire. We make your business easy for them to find, understand and recommend.",
    symptoms: [
      "AI tools recommend our competitors.",
      "Our details don’t match across the web.",
      "Our pages don’t answer questions directly.",
    ],
    whatWeDo: [
      "Pages that answer buyer questions in plain, direct language",
      "Structured data so machines understand your business",
      "Matching business details across the web",
      "Mentions on trusted third-party sites",
      "Monthly checks of what AI tools say about you",
    ],
    steps: [
      { title: "Check what AI says", time: "Week 1" },
      { title: "Fix your pages", time: "Weeks 2–3" },
      { title: "Build mentions", time: "Every month" },
      { title: "Recheck and report", time: "Every month" },
    ],
    faqs: [
      {
        q: "Is this different from SEO?",
        a: "Mostly it’s good SEO plus being mentioned in the right places. We’re honest about that, and we do both together.",
      },
      {
        q: "Can you guarantee ChatGPT will mention us?",
        a: "No. We do the work that makes it likely and show you each month what changed.",
      },
      {
        q: "Do we need this now?",
        a: "If your customers research before they buy, it’s worth starting while your competitors haven’t.",
      },
    ],
  },
  {
    slug: "link-building",
    line: "growth",
    name: "Link building & digital PR",
    icon: "link",
    short: "Earn links from trusted websites so Google trusts yours.",
    formLabel: "link building",
    title: "Links that make Google trust your site",
    intro:
      "Other trusted websites linking to yours is still one of the strongest signals Google uses. We earn those links through guest articles, PR and partnerships, never by buying them.",
    symptoms: [
      "Competitors with weaker sites outrank us.",
      "No other websites mention us.",
      "New pages take months to rank.",
    ],
    whatWeDo: [
      "Guest articles on relevant, real websites",
      "Digital PR: stories and expert comments for journalists",
      "Links from partners, suppliers and associations",
      "Turning existing mentions of you into links",
      "Quality directories only",
    ],
    steps: [
      { title: "Find opportunities", time: "Week 1" },
      { title: "Create the content", time: "Every month" },
      { title: "Outreach", time: "Every month" },
      { title: "Report every link", time: "Every month" },
    ],
    faqs: [
      {
        q: "Do you buy links?",
        a: "No. Google penalises paid link schemes, and recovering from a penalty costs far more than doing it properly.",
      },
      {
        q: "How many links will we get?",
        a: "A few strong links beat many weak ones. Your plan sets a monthly target, and you see every link we earn.",
      },
      {
        q: "Where do the articles appear?",
        a: "On real websites your customers read, in your industry or area. Never on link farms.",
      },
    ],
  },
  {
    slug: "paid-ads",
    line: "growth",
    name: "Google & Meta ads",
    icon: "megaphone",
    short: "Ads that bring enquiries, with every call and form tracked.",
    formLabel: "ads",
    title: "Ads that bring enquiries, not just clicks",
    intro:
      "When you need customers now, we run Google and Meta ads that send people to pages built to convert, and track every call and form so you know what each enquiry cost.",
    symptoms: [
      "We tried ads and lost money.",
      "Lots of clicks, few enquiries.",
      "We can’t tell which ads work.",
    ],
    whatWeDo: [
      "Google Search, Performance Max and Meta campaigns",
      "A landing page built for each campaign",
      "Call, form and WhatsApp tracking",
      "Weekly tuning of bids, audiences and ads",
      "A monthly report on cost per enquiry",
    ],
    steps: [
      { title: "Set up tracking", time: "Week 1" },
      { title: "Build landing pages", time: "Week 2" },
      { title: "Launch and tune", time: "Every week" },
      { title: "Report", time: "Every month" },
    ],
    faqs: [
      {
        q: "How much should we spend on ads?",
        a: "Enough to learn quickly. We recommend a starting budget after the audit, and you pay Google and Meta directly.",
      },
      {
        q: "How fast will we see results?",
        a: "Ads bring traffic within days. The first month is mostly learning which searches and audiences turn into enquiries.",
      },
      {
        q: "Do we need a new website for ads?",
        a: "Not always. A focused landing page often does better than sending ads to your homepage.",
      },
    ],
  },
  {
    slug: "conversion",
    line: "growth",
    name: "AI follow-up & automation",
    icon: "cursor",
    short:
      "AI replies to every new enquiry in seconds, so no lead goes cold.",
    formLabel: "AI follow-up",
    title: "Answer every enquiry in seconds, even at 11pm",
    intro:
      "We fix what stops visitors getting in touch, then set up AI follow-up that replies to every new enquiry in seconds, in your voice, by email or WhatsApp, and hands over to a person as soon as they reply.",
    symptoms: [
      "Enquiries wait hours or days for a reply.",
      "Leads come in after hours and go cold.",
      "We lose track of who we’ve answered.",
    ],
    whatWeDo: [
      "Clear calls to action, faster pages and shorter forms",
      "AI replies to every new enquiry, written in your voice from your services and FAQs",
      "Hand-over to a person by email or WhatsApp as soon as someone replies",
      "Automatic sorting so urgent and high-value leads reach you first",
      "A simple CRM so every lead has an owner",
    ],
    steps: [
      { title: "Find the leaks", time: "Week 1" },
      { title: "Fix the path", time: "Weeks 2–3" },
      { title: "Set up AI follow-up", time: "Week 4" },
      { title: "Review and improve", time: "Every month" },
    ],
    faqs: [
      {
        q: "Will AI replies feel robotic?",
        a: "No. Replies are written from your own services, prices and FAQs, in your voice, and a person takes over as soon as the customer replies.",
      },
      {
        q: "Can AI say something wrong to a customer?",
        a: "It only answers from the information you approve, and anything it isn’t sure about goes to your team instead of a guess. You see every message it sends.",
      },
      {
        q: "Which tools do you use?",
        a: "Whatever fits your business, from your existing email and WhatsApp to a CRM you can run yourself. You own the accounts.",
      },
    ],
  },
  {
    slug: "email-marketing",
    line: "growth",
    name: "Email marketing",
    icon: "envelope",
    short:
      "Welcome emails, newsletters and follow-ups that turn sign-ups into customers.",
    formLabel: "email marketing",
    title: "Email that keeps you in front of your customers",
    intro:
      "We grow your list from your website, then write and run the emails that bring people back: a welcome series, a regular newsletter and offers that go to the right people.",
    symptoms: [
      "We collect emails and never send anything.",
      "Our emails land in spam.",
      "We don’t know if our newsletter works.",
    ],
    whatWeDo: [
      "Sign-up forms and offers on your website that grow the list",
      "A welcome series that introduces you to every new subscriber",
      "A regular newsletter, written in your voice",
      "Deliverability set up properly: SPF, DKIM and DMARC",
      "A monthly report on opens, clicks and the enquiries email brings",
    ],
    steps: [
      { title: "Check your setup", time: "Week 1" },
      { title: "Fix delivery and sign-ups", time: "Week 2" },
      { title: "Launch the welcome series", time: "Weeks 3–4" },
      { title: "Send and report", time: "Every month" },
    ],
    faqs: [
      {
        q: "How is this different from AI follow-up?",
        a: "AI follow-up answers each new enquiry until it becomes a customer. Email marketing keeps in touch with everyone on your list, customers included, so they come back and buy again.",
      },
      {
        q: "Which email platform do you use?",
        a: "Whichever fits your size and budget, often Mailchimp, Brevo, Klaviyo or Kit. If you already have one with a list on it, we start there.",
      },
      {
        q: "Can you buy us an email list?",
        a: "No. Bought lists land in spam and usually break UK and Nigerian data protection rules. We grow your list from people who asked to hear from you.",
      },
    ],
  },
];

/**
 * The contact form's "help with" choices, one per service page. Built on the
 * server and passed down as props, so the form never bundles this file.
 */
export const serviceChoices = services.map(({ slug, formLabel }) => ({
  value: slug,
  label: formLabel,
}));

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
