"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "@phosphor-icons/react/ssr";
import type React from "react";
import { Ripple } from "@/components/ui/taut/ripple";
import { cn } from "@/lib/utils";

/**
 * Taut UI accordion (taut-ui.com, MIT) on Base UI, in Pagewell's look.
 *
 * The Taut move kept: each question is its own tinted piece, joined into one
 * stack with tight inner corners; the open one lifts away from its
 * neighbours and its corners round out to the full 8px, on Taut's spring.
 *
 * SEO: the root defaults to `hiddenUntilFound`, so every answer is in the
 * server HTML (as `hidden="until-found"`) and the browser's find-in-page
 * opens the right one. One open at a time (`multiple` is off by default).
 */
export function Accordion({
  className,
  hiddenUntilFound = true,
  ...props
}: AccordionPrimitive.Root.Props): React.ReactElement {
  return (
    <AccordionPrimitive.Root
      className={cn("flex flex-col gap-0.5", className)}
      data-slot="accordion"
      hiddenUntilFound={hiddenUntilFound}
      {...props}
    />
  );
}

export function AccordionItem({
  className,
  ...props
}: AccordionPrimitive.Item.Props): React.ReactElement {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "bg-tint overflow-hidden",
        "rounded-[3px] first:rounded-t-lg last:rounded-b-lg",
        "data-open:bg-tint-strong data-open:my-2 data-open:rounded-lg first:data-open:mt-0 last:data-open:mb-0",
        "[&:has(+[data-open])]:rounded-b-lg [[data-open]+&]:rounded-t-lg",
        "ease-spring transition-[border-radius,margin,background-color] duration-300 motion-reduce:transition-none",
        "has-[[data-slot=accordion-trigger]:focus-visible]:outline-2 has-[[data-slot=accordion-trigger]:focus-visible]:outline-offset-2 has-[[data-slot=accordion-trigger]:focus-visible]:outline-current",
        "data-disabled:pointer-events-none data-disabled:opacity-40",
        className,
      )}
      data-slot="accordion-item"
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props): React.ReactElement {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          "group/trigger relative flex flex-1 cursor-pointer items-center justify-between gap-6 overflow-hidden px-4 py-4 text-start outline-none disabled:pointer-events-none md:px-6 md:py-5",
          className,
        )}
        data-slot="accordion-trigger"
        {...props}
      >
        <span className="relative z-10 min-w-0 flex-1">{children}</span>
        <span
          aria-hidden="true"
          className="bg-tint group-hover/trigger:bg-tint-strong ease-spring relative z-10 grid size-8 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300 group-data-panel-open/trigger:rotate-45 motion-reduce:transition-none"
          data-slot="accordion-indicator"
        >
          <Plus weight="bold" className="size-3.5" />
        </span>
        <Ripple />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionPanel({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props): React.ReactElement {
  return (
    <AccordionPrimitive.Panel
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      data-slot="accordion-panel"
      {...props}
    >
      <div
        className={cn(
          "px-4 pb-5 transition-opacity duration-300 in-data-ending-style:opacity-0 in-data-starting-style:opacity-0 motion-reduce:transition-none md:px-6 md:pb-6",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { AccordionPrimitive, AccordionPanel as AccordionContent };
