import { ArrowUpRight, CheckCircle } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import {
  CaseSection,
  PointList,
} from "@/components/sections/case-study/case-section";
import { ScreenTabs } from "@/components/sections/case-study/screen-tabs";
import { CtaBand } from "@/components/sections/cta-band";
import { ProjectMedia } from "@/components/sections/project-media";
import { StatusBadge } from "@/components/sections/work-section";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Badge } from "@/components/ui/taut/badge";
import { getProject, projects, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { contactHref, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function metaTitle(project: Project) {
  return project.type === "Web app"
    ? `${project.name}: ${project.industry.toLowerCase()} web app case study`
    : `${project.name}: ${project.industry} website`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Page not found" };
  return {
    title: metaTitle(project),
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { images: [{ url: project.image.src }] },
  };
}

function Fact({
  term,
  className,
  children,
}: {
  term: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <dt className="text-small text-muted">{term}</dt>
      <dd className="text-regular font-medium">{children}</dd>
    </div>
  );
}

function ExternalLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const host = new URL(project.url).hostname.replace(/^www\./, "");
  const kind = project.type === "Web app" ? "product" : "website";

  // Sections are numbered in the order they appear, skipping any without data.
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} case study`,
    headline: project.headline ?? project.name,
    description: project.summary,
    url: `${site.url}/work/${project.slug}`,
    image: `${site.url}${project.image.src}`,
    genre: project.type,
    keywords: [...project.services, ...(project.stack ?? [])].join(", "),
    creator: { "@type": "Organization", name: site.name, url: site.url },
    about: {
      "@type": project.type === "Web app" ? "WebApplication" : "WebSite",
      name: project.name,
      url: project.url,
      ...(project.type === "Web app"
        ? { applicationCategory: "BusinessApplication" }
        : {}),
    },
    ...(project.year ? { dateCreated: String(project.year) } : {}),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        crumbs={[{ label: "Work", href: "/work" }, { label: project.name }]}
        label={`Case study · ${project.name}`}
        title={project.headline ?? project.name}
        intro={project.summary}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand" size="lg">
            {project.type}
          </Badge>
          <StatusBadge status={project.status} />
          {project.year && (
            <Badge variant="secondary" size="lg">
              {project.year}
            </Badge>
          )}
        </div>
        <dl className="border-border mt-2 grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-6 md:grid-cols-3">
          <Fact term="Client">{project.name}</Fact>
          <Fact term="Industry">{project.industry}</Fact>
          <Fact term="Market">{project.market}</Fact>
          <Fact term="Status">{project.status}</Fact>
          <Fact term="What we did">{project.services.join(", ")}</Fact>
          {/* Full width on phones so the domain has room; it still wraps if needed. */}
          <Fact
            term={project.type === "Web app" ? "Product" : "Live site"}
            className="col-span-2 md:col-span-1"
          >
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="decoration-neutral-darkest/30 hover:decoration-neutral-darkest inline-flex max-w-full min-w-0 items-center gap-1 wrap-anywhere underline underline-offset-4"
            >
              <ExternalLabel>{host}</ExternalLabel>
              <ArrowUpRight weight="bold" aria-hidden className="size-4" />
            </a>
          </Fact>
        </dl>
      </PageHeader>

      <div className="container-page">
        <RevealOnScroll duration={1}>
          <ProjectMedia
            project={project}
            priority
            sizes="(min-width: 1024px) 90vw, 92vw"
            inset="5%"
            className={cn(
              "aspect-[16/10]",
              project.image.width / project.image.height > 2
                ? "md:aspect-[2/1]"
                : "md:aspect-[16/9]",
            )}
          />
        </RevealOnScroll>
      </div>

      {/* The lede: what the client does and what we made. */}
      <section
        aria-labelledby="overview"
        className="container-page grid gap-8 pt-14 md:pt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16"
      >
        <h2 id="overview" className="text-small text-muted font-semibold">
          Overview
        </h2>
        <div className="flex flex-col gap-8">
          <p className="text-medium md:text-large text-neutral-darkest max-w-3xl leading-[1.4]">
            {project.overview}
          </p>
          {project.stack && (
            <ul className="flex flex-wrap gap-2" aria-label="Built with">
              {project.stack.map((t) => (
                <li key={t}>
                  <Badge variant="outline" size="lg">
                    {t}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {project.challenge && (
        <CaseSection
          id="challenge"
          number={num()}
          label="The challenge"
          title={
            project.type === "Web app"
              ? "A marketplace only works if both sides trust it"
              : "What the website had to do"
          }
        >
          <PointList points={project.challenge} />
        </CaseSection>
      )}

      {project.approach && (
        <CaseSection
          id="approach"
          number={num()}
          label="The approach"
          title="How we built it"
        >
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.approach.map((p) => (
              <li
                key={p.title}
                className="bg-tint flex flex-col gap-2 rounded-lg p-5 md:p-6"
              >
                <p className="text-regular font-semibold">{p.title}</p>
                <p className="text-small text-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </CaseSection>
      )}

      {/* Screens: a dark band with the product in tabs. */}
      {project.screens && project.screens.length > 0 && (
        <section
          aria-labelledby="screens"
          className="my-6 py-14 scheme-dark md:my-10 md:py-24"
        >
          <div className="container-page flex flex-col gap-10">
            <div className="section-header">
              <p className="text-small text-muted font-semibold">The {kind}</p>
              <h2 id="screens" className="heading-h3 font-sans text-balance">
                A closer <em className="accent-serif">look</em>
              </h2>
            </div>
            <ScreenTabs project={project} screens={project.screens} />
          </div>
        </section>
      )}

      {project.solution ? (
        <CaseSection
          id="solution"
          number={num()}
          label="The solution"
          title="A full-stack web app, from database to design system"
        >
          {project.solution.tiers && (
            <ol className="border-border divide-border divide-y overflow-hidden rounded-lg border">
              {project.solution.tiers.map((t, i) => (
                <li
                  key={t.name}
                  className="flex flex-col gap-3 p-5 md:flex-row md:items-center md:gap-8 md:p-6"
                >
                  <p className="flex w-56 shrink-0 items-center gap-3 font-semibold">
                    <span className="text-flamingo-dark font-serif text-xl tabular-nums">
                      {i + 1}.
                    </span>
                    {t.name}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {t.items.map((item) => (
                      <li key={item}>
                        <Badge variant="secondary" size="lg">
                          {item}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
          {project.solution.features && (
            <div className="grid gap-4 md:grid-cols-3">
              {project.solution.features.map((g) => (
                <div
                  key={g.title}
                  className="bg-tint flex flex-col gap-4 rounded-lg p-5 md:p-6"
                >
                  <h3 className="heading-h6 font-sans font-medium">
                    {g.title}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {g.items.map((item) => (
                      <li key={item} className="text-small flex gap-2.5">
                        <CheckCircle
                          weight="fill"
                          aria-hidden
                          className="text-flamingo-dark mt-0.5 size-4 shrink-0"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </CaseSection>
      ) : (
        <CaseSection
          id="solution"
          number={num()}
          label="The solution"
          title="What the website does"
        >
          <ul className="flex flex-col gap-4">
            {project.built.map((item) => (
              <li key={item} className="text-regular md:text-medium flex gap-3">
                <CheckCircle
                  weight="fill"
                  aria-hidden
                  className="text-flamingo-dark mt-1 size-5 shrink-0"
                />
                {item}
              </li>
            ))}
          </ul>
        </CaseSection>
      )}

      {project.stats && project.stats.length > 0 && (
        <CaseSection
          id="scope"
          number={num()}
          label="At a glance"
          title={`The ${kind} in numbers`}
        >
          <dl className="grid gap-4 sm:grid-cols-2">
            {project.stats.map((s) => (
              <div
                key={s.label}
                className={`on-dark flex flex-col-reverse gap-3 rounded-lg p-6 text-white md:p-8 ${kind === "product" ? "bg-ink" : "bg-neutral-darkest"}`}
              >
                <dt className="text-small text-muted wrap-normal">{s.label}</dt>
                <dd className="heading-h2 font-serif">{s.value}</dd>
              </div>
            ))}
          </dl>
          {project.status !== "Live" && (
            <p className="text-small text-muted max-w-xl">
              {project.name} is {project.status.toLowerCase()}. These are facts
              about what we built; usage results come once it launches.
            </p>
          )}
        </CaseSection>
      )}

      {project.testimonial && (
        <section className="container-page py-14 md:py-20">
          <figure className="bg-flamingo-lightest flex flex-col gap-8 rounded-lg p-6 md:p-12">
            <blockquote className="heading-h4 max-w-4xl font-sans text-balance">
              “{project.testimonial.quote}”
            </blockquote>
            <figcaption className="text-regular">
              <span className="font-semibold">{project.testimonial.name}</span>
              <span className="text-muted">, {project.testimonial.role}</span>
            </figcaption>
          </figure>
        </section>
      )}

      {/* Next project and the two ways forward. */}
      <section
        aria-labelledby="next-project"
        className="container-page flex flex-col gap-10 py-14 md:py-20"
      >
        <div className="border-border flex flex-wrap items-center justify-between gap-4 border-t pt-8">
          <div className="flex flex-wrap gap-3">
            <Button
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              iconRight={
                <ArrowUpRight weight="bold" aria-hidden className="size-4" />
              }
            >
              <ExternalLabel>
                {project.type === "Web app"
                  ? `Visit ${project.name}`
                  : "Visit the live site"}
              </ExternalLabel>
            </Button>
            <Button href={contactHref} variant="secondary">
              Book a call
            </Button>
          </div>
          <Link
            href="/work"
            className="text-small text-muted hover:text-neutral-darkest tap-target underline-offset-4 hover:underline"
          >
            See all work
          </Link>
        </div>

        <Link
          href={`/work/${next.slug}`}
          className="group grid items-center gap-6 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12"
        >
          <div className="flex flex-col gap-3">
            <p className="text-small text-muted font-semibold">Next project</p>
            <h2 id="next-project" className="heading-h3 font-sans text-balance">
              {next.name}
            </h2>
            <p className="text-regular text-soft max-w-md">{next.summary}</p>
            <span className="text-regular mt-2 inline-flex items-center gap-2 font-medium underline-offset-4 group-hover:underline">
              Read the case study
              <ArrowUpRight
                weight="bold"
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </span>
          </div>
          <RevealOnScroll duration={1}>
            <ProjectMedia
              project={next}
              sizes="(min-width: 768px) 55vw, 92vw"
              className="aspect-[16/10]"
            />
          </RevealOnScroll>
        </Link>
      </section>

      <CtaBand />
    </main>
  );
}
