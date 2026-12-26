"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-line", className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  heading = true,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  /** False in a menu, where the names are not headings of the page. */
  heading?: boolean;
}) {
  const trigger = (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn(
        "flex flex-1 cursor-pointer items-start justify-between gap-6 py-6 text-left text-[1.375rem] font-normal leading-snug tracking-[-0.03em] text-ink outline-none transition-colors hover:text-accent-ink focus-visible:ring-[3px] focus-visible:ring-ring/60",
        className,
      )}
      {...props}
    >
      {children}
      <span className="acc-mark" aria-hidden />
    </AccordionPrimitive.Trigger>
  );
  return heading ? (
    <AccordionPrimitive.Header className="flex">
      {trigger}
    </AccordionPrimitive.Header>
  ) : (
    <div className="flex">{trigger}</div>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden text-base text-ink-soft data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn("max-w-[42rem] pb-7 pr-8 leading-relaxed", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
