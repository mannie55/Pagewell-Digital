import Image, { type StaticImageData } from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * A project's screen, framed and floating over a blurred, accent-tinted copy
 * of itself. The backdrop requests a tiny image (sizes="64px"): the blur hides
 * the low resolution and it costs almost nothing to load.
 * `.work-shot` lets the framed site land a beat after its card (globals.css).
 *
 * Pass `screen` to frame another screen of the same project (the case study
 * tabs); `device="mobile"` frames it as a phone.
 */
export function ProjectMedia({
  project,
  sizes,
  priority = false,
  className,
  screen,
  inset = "8%",
}: {
  project: Pick<Project, "accent" | "image" | "imageAlt">;
  /** `sizes` for the framed screenshot. */
  sizes: string;
  priority?: boolean;
  className?: string;
  screen?: {
    image: StaticImageData;
    alt: string;
    device?: "desktop" | "mobile";
  };
  /** Space around the framed screen. */
  inset?: string;
}) {
  const image = screen?.image ?? project.image;
  const alt = screen?.alt ?? project.imageAlt;
  const mobile = screen?.device === "mobile";
  // Wide app screens would shrink to a strip on a phone: there they fill the
  // frame and show their top-left corner (logo, nav, first cards) instead.
  const wide = image.width / image.height > 1.7;
  return (
    <div
      className={cn("relative overflow-hidden rounded-lg", className)}
      style={{ backgroundColor: project.accent }}
    >
      <Image
        src={image}
        alt=""
        aria-hidden
        fill
        sizes="64px"
        className="scale-125 object-cover opacity-70 blur-2xl"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `linear-gradient(160deg, ${project.accent}b3 0%, ${project.accent}4d 55%, rgb(28 25 23 / 0.6) 100%)`,
        }}
      />
      <div className="absolute inset-0" style={{ padding: inset }}>
        {/* A size container, so the frame can fit its screenshot's own shape
            inside the space left: as wide as it can be without overflowing. */}
        <div
          className="flex size-full items-center justify-center"
          style={{ containerType: "size" }}
        >
          <div
            className={cn(
              "transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none",
              wide && "max-md:size-full",
            )}
          >
            <div
              data-reveal
              className={cn(
                "work-shot relative overflow-hidden shadow-[0_30px_60px_-24px_rgb(0_0_0/0.65)] ring-1 ring-white/20",
                mobile ? "rounded-[1.25rem]" : "rounded-md",
                wide && "max-md:size-full!",
              )}
              style={{
                aspectRatio: `${image.width} / ${image.height}`,
                width: `min(100cqw, calc(100cqh * ${image.width / image.height}))`,
              }}
            >
              <Image
                src={image}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                className={cn(
                  "object-cover object-top",
                  wide && "max-md:object-left-top",
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
