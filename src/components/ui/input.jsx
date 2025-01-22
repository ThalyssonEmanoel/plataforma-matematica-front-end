import * as React from "react"
import { ImagePlus } from "lucide-react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef(({ className, type, placeholder, ...props }, ref) => {
  if (type === "file") {
    return (
      <label className="cursor-pointer p-1">
      <ImagePlus data-test="inputImagem" className="h-20 w-20 border-2 border-white rounded-3xl p-4 -mb-8 hover:shadow-md hover:shadow-white active:shadow-lg active:shadow-white" />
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
        "flex h-10 w-80 rounded-md border border-input bg-transparent px-3 py-1 placeholder:text-lg placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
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
