import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * One chapter of a case study: a numbered label and heading on the left,
 * the content on the right (stacked on phones).
 */
export function CaseSection({
  id,
  number,
  label,
  title,
  children,
  className,
}: {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "container-page grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16",
        className,
      )}
    >
      <div className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
        <p className="text-small text-muted flex items-center gap-3 font-semibold">
          <span className="text-flamingo-dark font-serif text-lg tabular-nums">
            {number}
          </span>
          {label}
        </p>
        <h2 id={id} className="heading-h4 max-w-md font-sans text-balance">
          {title}
        </h2>
      </div>
      <div className="flex min-w-0 flex-col gap-10">{children}</div>
    </section>
  );
}

/** Numbered points with a bold lead-in, as in "1. Trust on both sides. Brands…". */
export function PointList({
  points,
  numbered = true,
}: {
  points: { title: string; body: string }[];
  numbered?: boolean;
}) {
  return (
    <ol className="flex flex-col">
      {points.map((p, i) => (
        <li
          key={p.title}
          className="border-border flex gap-5 border-t py-6 first:border-t-0 first:pt-0 md:gap-8"
        >
          {numbered && (
            <span
              aria-hidden
              className="text-muted w-8 shrink-0 font-serif text-2xl tabular-nums md:text-3xl"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          <p className="text-regular md:text-medium text-soft max-w-2xl">
            <strong className="text-neutral-darkest font-semibold">
              {p.title}
            </strong>{" "}
            {p.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
