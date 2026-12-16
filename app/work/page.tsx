import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CtaBand } from "@/components/sections/cta-band";
import { WorkFilter } from "@/components/sections/case-study/work-filter";
import { ProjectGrid } from "@/components/sections/work-section";
import { portfolioFacts, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Websites Pagewell has built for businesses in the UK, Nigeria and Canada, and Clippifi, a creator marketplace web app. Each with a case study and a link to the real thing.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const counts = {
    all: projects.length,
    website: projects.filter((p) => p.type === "Website").length,
    "web-app": projects.filter((p) => p.type === "Web app").length,
  };

  return (
    <main>
      <PageHeader
        crumbs={[{ label: "Work" }]}
        label="Case studies"
        title={
          <>
            Websites and web apps, built to do a{" "}
            <em className="accent-serif">job</em>
          </>
        }
        intro="Client websites built to turn visits into enquiries, and a two-sided marketplace we designed and built from the ground up. Every project links to the real thing."
      >
        <dl className="border-border mt-4 grid grid-cols-2 gap-x-6 gap-y-8 border-t pt-8 md:grid-cols-3">
          {portfolioFacts.map((f) => (
            <div
              key={f.label}
              className="flex flex-col-reverse justify-end gap-1"
            >
              <dt className="text-small text-muted max-w-[16rem] wrap-normal">
                {f.label}
              </dt>
              <dd className="heading-h3 font-serif">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>
      <section
        aria-labelledby="projects-heading"
        className="mb-14 py-14 scheme-dark md:mb-28 md:py-24"
      >
        <h2 id="projects-heading" className="sr-only">
          Projects
        </h2>
        <div className="container-page">
          <WorkFilter counts={counts}>
            <ProjectGrid />
          </WorkFilter>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
