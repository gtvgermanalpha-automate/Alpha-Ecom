import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/*
  One primary button per view: solid navy on light ("default"), solid teal on dark ("cyan").
  Both are cut at the logo's angle; everything else is a plain outlined or underlined control.
*/
const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-medium tracking-[-0.015em] transition-[background-color,border-color,color,opacity] duration-300 ease-out cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default: "btn-cut text-white [--btn:#121243] [--btn-hover:#2c2c74]",
        cyan: "btn-cut text-petrol-900 [--btn:#1ccad0] [--btn-hover:#ffffff]",
        navy: "btn-cut text-white [--btn:#121243] [--btn-hover:#2c2c74]",
        header: "btn-cut btn-header",
        outline: "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-surface",
        "outline-white": "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-midnight",
        soft: "bg-wash text-ink hover:bg-line",
        ghost: "text-ink hover:bg-wash",
        link: "text-ink underline decoration-line-strong underline-offset-[0.4em] hover:decoration-accent-ink",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6 text-[0.9375rem]",
        lg: "h-12 px-7 text-base",
        xl: "h-[3.75rem] px-9 text-[1.0625rem]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
