import * as React from "react";

import { cn } from "@/lib/utils";

/** A native checkbox; the tick is drawn in CSS (.tick in pages.css). */
function Checkbox({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return <input type="checkbox" data-slot="checkbox" className={cn("tick", className)} {...props} />;
}

export { Checkbox };
