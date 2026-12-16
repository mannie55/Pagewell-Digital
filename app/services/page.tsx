import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { ServiceIcon } from "@/components/ui/service-icon";
import { Tag } from "@/components/ui/tag";
import { Badge } from "@/components/ui/taut/badge";
import { type Service, services } from "@/data/services";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design and development, web apps, SEO, local SEO, AI search optimisation, link building, Google and Meta ads, AI follow-up and email marketing.",
  alternates: { canonical: "/services" },
};

const website = services.find((s) => s.line === "websites")!;
const webApp = services.find((s) => s.line === "web-apps")!;
const growth = services.filter((s) => s.line === "growth");

// Growth bento: the first card is wide, the rest alternate warm and neutral fills.
const growthFills = [
  "bg-flamingo-lightest md:col-span-2",
  "bg-tint",
  "bg-tint",
  "bg-flamingo-lightest",
  "bg-tint",
  "bg-tint",
  "bg-flamingo-lightest",
];

function ServiceLink({
  service,
  dark = false,
  ink = false,
  size = "regular",
  badge,
  tags,
}: {
  service: Service;
  dark?: boolean;
  /** The web-app line: Ink icon tile and badge instead of Flamingo. */
  ink?: boolean;
  size?: "large" | "regular";
  badge?: string;
  /** Platforms shown as chips on the large cards. */
  tags?: string[];
}) {
  const large = size === "large";
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group flex h-full flex-col justify-between gap-10 rounded-lg p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:p-8",
        large ? "min-h-72 md:min-h-80" : "min-h-60",
      )}
    >
      <span className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "flex items-center justify-center rounded-sm",
            large ? "size-14" : "size-12",
            dark
              ? "bg-flamingo-light text-flamingo-darkest"
              : ink
                ? "bg-ink text-white"
                : "bg-flamingo-dark text-white",
          )}
        >
          <ServiceIcon
            name={service.icon}
            className={large ? "size-7" : "size-6"}
          />
        </span>
        {badge && (
          <Badge
            variant={dark ? "secondary" : "outline"}
            size="lg"
            className={
              dark
                ? "text-white"
                : ink
                  ? "border-ink-lighter text-ink"
                  : undefined
            }
          >
            {badge}
          </Badge>
        )}
      </span>
      <span className="flex flex-col gap-2">
        {tags && (
          <span className="mb-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </span>
        )}
        <h3
          className={cn(
            "font-sans text-balance",
            large ? "heading-h4" : "heading-h5",
          )}
        >
          <span>
            {service.name}
            <ArrowRight
              aria-hidden
              className="ml-3 inline size-5 align-[-0.125em] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </span>
        </h3>
        <span
          className={cn(
            "text-soft max-w-md",
            large ? "text-medium" : "text-regular",
          )}
        >
          {service.short}
        </span>
      </span>
    </Link>
  );
}

function GroupHeader({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 id={id} className="heading-h4 font-sans">
        {title}
      </h2>
      <p className="text-regular text-muted max-w-2xl">{intro}</p>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        crumbs={[{ label: "Services" }]}
        title={
          <>
            Everything your website needs to{" "}
            <em className="accent-serif">grow</em>
          </>
        }
        intro="Websites are what we do most, and we build web apps when a business needs a product people log into. Start with what’s holding you back: most businesses need two or three of these, not all of them."
      />

      <section
        aria-labelledby="build-heading"
        className="container-page flex flex-col gap-6 pb-14 md:pb-20"
      >
        <GroupHeader
          id="build-heading"
          title="Build"
          intro="A website that gets found and chosen, or a web app your customers and team use every day."
        />
        <ul className="grid gap-3 lg:grid-cols-3">
          <RevealOnScroll
            as="li"
            className="bg-neutral-darkest on-dark rounded-lg text-white lg:col-span-2"
          >
            <ServiceLink
              service={website}
              dark
              size="large"
              badge="Where most clients start"
              tags={["Webflow", "WordPress", "Shopify", "Next.js"]}
            />
          </RevealOnScroll>
          <RevealOnScroll
            as="li"
            delay={0.08}
            className="bg-ink-lightest rounded-lg"
          >
            <ServiceLink
              service={webApp}
              ink
              size="large"
              badge="Web apps"
              tags={["Next.js", "TypeScript", "Postgres"]}
            />
          </RevealOnScroll>
        </ul>
      </section>

      <section
        aria-labelledby="grow-heading"
        className="container-page flex flex-col gap-6 pb-14 md:pb-28"
      >
        <GroupHeader
          id="grow-heading"
          title="Grow"
          intro="Monthly work that brings the right people to your website and turns more of them into customers."
        />
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {growth.map((s, i) => (
            <RevealOnScroll
              as="li"
              key={s.slug}
              delay={(i % 4) * 0.08}
              className={cn("rounded-lg", growthFills[i])}
            >
              <ServiceLink service={s} />
            </RevealOnScroll>
          ))}
        </ul>
      </section>
      <CtaBand />
    </main>
  );
}
