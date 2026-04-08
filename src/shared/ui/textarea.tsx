import * as React from "react"

import { cn } from "@/shared/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-sm border border-app-border bg-transparent px-2.5 py-2 text-base transition-colors outline-none placeholder:text-text-tertiary focus-visible:border-app-accent focus-visible:ring-1 focus-visible:ring-app-accent/50 disabled:cursor-not-allowed disabled:bg-bg-secondary/50 disabled:opacity-50 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
