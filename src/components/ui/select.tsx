import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * The browser's own list: the phone's native picker on phones, full keyboard support everywhere,
 * and no script. Browsers that can style it draw it in the site's look (.pick in pages.css).
 */
function Select({
  className,
  placeholder,
  options,
  ...props
}: React.ComponentProps<"select"> & { placeholder: string; options: string[] }) {
  return (
    <select data-slot="select" className={cn("pick", className)} {...props}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

export { Select };
