"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/taut/switch";

type Optional = "analytics" | "marketing";

const groups: {
  key: "necessary" | Optional;
  label: string;
  body: string;
}[] = [
  {
    key: "necessary",
    label: "Necessary",
    body: "Keep the site working and remember this choice. Always on.",
  },
  {
    key: "analytics",
    label: "Analytics",
    body: "Show us which pages help, so we can improve them.",
  },
  {
    key: "marketing",
    label: "Marketing",
    body: "Measure whether our ads and emails reach the right people.",
  },
];

/** The "Manage" panel of the cookie banner: one switch per cookie group. */
export default function CookiePreferences({
  analytics,
  marketing,
  onChange,
}: {
  analytics: boolean;
  marketing: boolean;
  onChange: (key: Optional, on: boolean) => void;
}) {
  const id = useId();
  const values = { necessary: true, analytics, marketing };

  return (
    <ul className="divide-border border-border flex flex-col divide-y border-y">
      {groups.map((g) => (
        <li key={g.key} className="flex items-start justify-between gap-4 py-3">
          <div className="flex flex-col gap-0.5">
            <label
              htmlFor={`${id}-${g.key}`}
              className="text-small font-medium"
            >
              {g.label}
            </label>
            <p id={`${id}-${g.key}-desc`} className="text-small text-muted">
              {g.body}
            </p>
          </div>
          <Switch
            id={`${id}-${g.key}`}
            size="sm"
            aria-describedby={`${id}-${g.key}-desc`}
            checked={values[g.key]}
            disabled={g.key === "necessary"}
            onCheckedChange={(on) => {
              if (g.key !== "necessary") onChange(g.key, on);
            }}
          />
        </li>
      ))}
    </ul>
  );
}
