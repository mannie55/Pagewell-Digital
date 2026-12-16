"use client";

import type { Project, Screen } from "@/data/projects";
import { ProjectMedia } from "@/components/sections/project-media";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/taut/tabs";

/**
 * A project's screens behind Taut tabs. Every panel stays in the HTML
 * (keepMounted), so the screenshots and their alt text are crawlable; only
 * the visible one loads its full image.
 */
export function ScreenTabs({
  project,
  screens,
}: {
  project: Pick<Project, "accent" | "image" | "imageAlt">;
  screens: Screen[];
}) {
  return (
    <RevealOnScroll duration={1}>
      <Tabs defaultValue={screens[0].label} className="gap-6 md:gap-8">
        {/* Scrolls sideways on small phones rather than squeezing the labels. */}
        <div className="-mx-4 [scrollbar-width:none] overflow-x-auto px-4 md:mx-0 md:px-0">
          <TabsList
            variant="pill"
            aria-label="Screens"
            className="[--tab-h:2.5rem] [--tab-on:var(--color-neutral-darkest)] [&_[data-slot=tab-indicator]]:bg-white"
          >
            {screens.map((s) => (
              <TabsTab key={s.label} value={s.label} className="px-4 text-sm">
                {s.label}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {screens.map((s) => (
          <TabsPanel
            key={s.label}
            value={s.label}
            keepMounted
            className="data-[hidden]:hidden"
          >
            <ProjectMedia
              project={project}
              screen={s}
              sizes="(min-width: 1024px) 80vw, 92vw"
              inset="5%"
              className="aspect-[16/10] md:aspect-[16/9]"
            />
          </TabsPanel>
        ))}
      </Tabs>
    </RevealOnScroll>
  );
}
