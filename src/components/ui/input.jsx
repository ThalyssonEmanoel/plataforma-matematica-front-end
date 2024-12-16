import * as React from "react"
import { ImagePlus } from "lucide-react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, placeholder, ...props }, ref) => {
  if (type === "file") {
    return (
      <label className="cursor-pointer border border-gray-950 p-1 rounded">
        <ImagePlus className="h-6 w-6" />
        <input
          type={type}
          className="hidden"
          ref={ref}
          {...props}
        />
      </label>
    )
  }

  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      )}
      placeholder={placeholder}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
