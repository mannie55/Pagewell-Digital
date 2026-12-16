import Link from "next/link";
import { Button } from "@/components/ui/button";
import { RevealHeading } from "@/components/ui/reveal-heading";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Tag } from "@/components/ui/tag";
import { Badge } from "@/components/ui/taut/badge";
import { Card } from "@/components/ui/taut/card";
import {
  featuredProject,
  websiteProjects,
  type Project,
} from "@/data/projects";
import { cn } from "@/lib/cn";
import { contactHref } from "@/lib/site";
import { ProjectMedia } from "./project-media";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/** "Live" or "In private beta", with a status dot. */
export function StatusBadge({
  status,
  className,
}: {
  status: Project["status"];
  className?: string;
}) {
  const live = status === "Live";
  return (
    <Badge variant="secondary" size="lg" className={cn("gap-2", className)}>
      <span className="relative flex size-2">
        {!live && (
          <span className="absolute inset-0 animate-ping rounded-full bg-amber-300 opacity-60 motion-reduce:hidden" />
        )}
        <span
          className={
            live
              ? "relative size-2 rounded-full bg-emerald-400"
              : "relative size-2 rounded-full bg-amber-300"
          }
        />
      </span>
      {status}
    </Badge>
  );
}

/**
 * The flagship: the story and the facts side by side, then the product
 * full width underneath. The whole card is one link to the case study.
 */
function FeaturedProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const stats = project.stats?.slice(0, 3) ?? [];
  const stack = project.stack ?? [];
  const shownStack = stack.slice(0, 6);

  return (
    <RevealOnScroll as="article" duration={1}>
      <Card
        ripple
        render={<Link href={`/work/${project.slug}`} />}
        className="group bg-ink flex flex-col overflow-hidden rounded-lg text-white ring-1 ring-white/10 transition-[background-color,box-shadow] duration-300 [button&,a&]:hover:bg-[color-mix(in_oklab,var(--color-ink),white_5%)] [button&,a&]:hover:ring-white/25 [button&,a&]:focus-visible:ring-white"
      >
        <div className="grid gap-10 p-5 md:p-10 lg:grid-cols-2 lg:gap-16 xl:p-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {project.logo && (
                // eslint-disable-next-line @next/next/no-img-element -- a tiny static SVG logo
                <img
                  src={project.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="mr-1 size-10 rounded-sm bg-white p-2"
                />
              )}
              <Badge variant="brand" size="lg">
                {project.type}
              </Badge>
              <StatusBadge status={project.status} className="text-white" />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-small text-muted font-semibold">
                Featured case study
              </p>
              <Heading className="heading-h3 font-sans text-balance">
                {project.name}
              </Heading>
              <p className="text-regular md:text-medium text-soft max-w-xl">
                {project.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8">
            {stats.length > 0 && (
              <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col-reverse justify-end gap-1"
                  >
                    <dt className="text-tiny md:text-small text-muted wrap-normal">
                      {s.label}
                    </dt>
                    <dd className="heading-h4 font-serif text-white">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="flex flex-col gap-6">
              {shownStack.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label="Built with">
                  {shownStack.map((t) => (
                    <li key={t}>
                      <Badge variant="secondary" className="text-white/80">
                        {t}
                      </Badge>
                    </li>
                  ))}
                  {stack.length > shownStack.length && (
                    <li>
                      <Badge variant="secondary" className="text-white/80">
                        +{stack.length - shownStack.length} more
                      </Badge>
                    </li>
                  )}
                </ul>
              )}
              <span className="text-regular inline-flex items-center gap-3 font-medium">
                <span className="bg-flamingo-dark flex size-10 items-center justify-center rounded-sm text-white transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                  <ArrowIcon className="size-5" />
                </span>
                Read the case study
              </span>
            </div>
          </div>
        </div>

        <ProjectMedia
          project={project}
          priority={headingLevel === "h2"}
          sizes="(min-width: 768px) 90vw, 92vw"
          inset="5%"
          className="aspect-[16/10] rounded-none md:aspect-[2/1]"
        />
      </Card>
    </RevealOnScroll>
  );
}

function ProjectCard({
  project,
  index,
  summary,
}: {
  project: Project;
  index: number;
  summary: boolean;
}) {
  return (
    // Right-column cards start a beat later, so a row arrives left to right.
    <RevealOnScroll as="article" delay={index % 2 ? 0.15 : 0} duration={1}>
      <Link
        href={`/work/${project.slug}`}
        className="group flex flex-col gap-6 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <div className="relative">
          <ProjectMedia
            project={project}
            sizes="(min-width: 768px) 42vw, 84vw"
            className="aspect-[5/4] ring-1 ring-white/10 transition-shadow duration-500 group-hover:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
          />
          <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
            <Badge size="lg" className="bg-neutral-darkest/70 backdrop-blur-md">
              {project.type}
            </Badge>
          </div>
          <span
            aria-hidden
            className="bg-flamingo absolute right-4 bottom-4 flex size-12 translate-y-2 items-center justify-center rounded-sm text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
          >
            <ArrowIcon className="size-5" />
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {/* Always stacked: real names vary too much in length to share a row with the services. */}
          <div className="flex flex-col gap-2">
            <RevealHeading
              as="h3"
              effect="none"
              className="heading-h5 font-sans text-white"
            >
              {project.name}
            </RevealHeading>
            <ul
              className="text-small text-muted flex flex-wrap items-center gap-x-2 gap-y-1"
              aria-label="Details"
            >
              {[project.industry, project.market].map((s, i) => (
                <li key={s} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden className="text-white/30">
                      ·
                    </span>
                  )}
                  {s}
                </li>
              ))}
            </ul>
          </div>
          {summary && (
            <p className="text-regular text-muted max-w-xl">
              {project.summary}
            </p>
          )}
        </div>
      </Link>
    </RevealOnScroll>
  );
}

/**
 * The flagship web app as a wide card, then the websites in a two-column
 * staggered grid (the right column sits lower; translate keeps reading order).
 * `summary={false}` drops each website's paragraph on the home page.
 */
export function ProjectGrid({
  summary = true,
  featuredHeading = "h3",
}: {
  summary?: boolean;
  featuredHeading?: "h2" | "h3";
}) {
  return (
    <div className="flex flex-col gap-14 md:gap-24">
      {featuredProject && (
        <div data-type="web-app">
          <FeaturedProjectCard
            project={featuredProject}
            headingLevel={featuredHeading}
          />
        </div>
      )}
      <div data-type="website" className="flex flex-col gap-10 md:gap-14">
        <div className="border-t border-white/15 pt-6">
          <p className="text-regular font-medium text-white">Client websites</p>
        </div>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 md:gap-y-24 md:pb-40 xl:gap-x-12">
          {websiteProjects.map((project, i) => (
            <li key={project.slug} className="md:even:translate-y-40">
              <ProjectCard project={project} index={i} summary={summary} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Selected work on the home page: the flagship app, the websites, then the CTA. */
export function WorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="render-when-near scroll-mt-24 py-14 scheme-dark md:py-28"
    >
      <div className="container-page flex flex-col gap-12 md:gap-20">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="section-header">
            <Tag as="p" muted>
              Work
            </Tag>
            <RevealHeading
              id="work-heading"
              className="heading-h2 font-sans text-balance"
            >
              Websites and web <em className="accent-serif">apps</em>
            </RevealHeading>
            <p className="text-regular md:text-medium text-muted max-w-xl">
              Live websites for businesses in the UK, Nigeria and Canada, and
              Clippifi, a marketplace web app we designed and built.
            </p>
          </div>
          <Button
            href="/work"
            variant="secondary"
            tone="dark"
            className="self-start md:self-auto"
          >
            See all work
          </Button>
        </header>

        <ProjectGrid summary={false} />

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-8">
          <p className="text-regular text-muted max-w-md">
            Need a website that brings in customers, or a product built from
            scratch?
          </p>
          <Button href={contactHref} tone="dark">
            Start your project
          </Button>
        </div>
      </div>
    </section>
  );
}
