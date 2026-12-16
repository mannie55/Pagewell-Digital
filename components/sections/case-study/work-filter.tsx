"use client";

import { useState, type ReactNode } from "react";
import { Tabs, TabsList, TabsTab } from "@/components/ui/taut/tabs";

type Filter = "all" | "website" | "web-app";

/**
 * All / Websites / Web apps. The projects are server-rendered children, so
 * every case study link is in the HTML; the tabs only hide what doesn't match
 * (items carry `data-type`). Without JavaScript everything shows.
 */
export function WorkFilter({
  counts,
  children,
}: {
  counts: Record<Filter, number>;
  children: ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const tabs: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "website", label: "Websites" },
    { value: "web-app", label: "Web apps" },
  ];

  return (
    <div className="flex flex-col gap-10 md:gap-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          value={filter}
          onValueChange={(v) => setFilter(v as Filter)}
          aria-label="Filter projects"
        >
          {/* On the dark band the sliding pill is white with dark text. */}
          <TabsList
            variant="pill"
            className="[--tab-h:2.5rem] [--tab-on:var(--color-neutral-darkest)] [&_[data-slot=tab-indicator]]:bg-white"
          >
            {tabs.map((t) => (
              <TabsTab
                key={t.value}
                value={t.value}
                className="px-3 text-sm sm:px-4"
              >
                {t.label}
                <span className="tabular-nums opacity-60">
                  {counts[t.value]}
                </span>
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
        <p className="text-small text-muted" aria-live="polite">
          Showing {counts[filter]} of {counts.all} projects
        </p>
      </div>
      <div
        data-filter={filter}
        className="[&[data-filter=web-app]_[data-type=website]]:hidden [&[data-filter=website]_[data-type=web-app]]:hidden"
      >
        {children}
      </div>
    </div>
  );
}
