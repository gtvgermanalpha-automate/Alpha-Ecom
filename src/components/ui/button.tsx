import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/*
  One primary button per view. On a light ground it is the petrol-to-cyan fill ("default");
  on a dark ground it is solid cyan with petrol text ("cyan"). Everything else is outlined.
  Every button gives press feedback (scale 0.97).
*/
const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.97] cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        default:
          "border border-[#0a5e67] bg-accent-fill text-white",
        cyan: "bg-habanero text-petrol-900 hover:bg-[#6cf0f2]",
        navy: "border border-navy-900 bg-midnight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-navy-700",
        outline:
          "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-surface",
        "outline-white":
          "border border-white/30 bg-white/5 text-white hover:border-white hover:bg-white hover:text-midnight",
        soft: "border border-aster-200 bg-aster-100 text-navy hover:bg-aster-200",
        ghost: "text-navy hover:bg-aster-100",
        link: "text-navy underline-offset-4 hover:text-aster-700 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6",
        lg: "h-12 px-6 text-[0.95rem]",
        xl: "h-14 px-7 text-base",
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
