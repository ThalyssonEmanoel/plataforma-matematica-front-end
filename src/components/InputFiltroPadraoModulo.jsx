"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function ComboboxDemoModulos({ onSelect, frameworks }) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          data-test="filtrarModulo"
          aria-expanded={open}
          className="w-[400px] justify-between h-10 border border-gray-300 "
        >
          {value
            ? frameworks.find((framework) => framework.value === value)?.label
            : "Filtrar por módulo"}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0">
        <Command>
          <CommandInput placeholder="Search módulo..." />
          <CommandList>
            <CommandEmpty>No módulo found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((framework) => (
                <div key={framework.value}>
                  <CommandItem
                    key={framework.id}
                    value={framework.value}
                    data-test={framework.value}
                    onSelect={(currentValue) => {
                      const selectedValue = currentValue === value ? "" : currentValue
                      setValue(selectedValue)
                      setOpen(false)

                      const selectedFramework = frameworks.find(
                        (framework) => framework.value === selectedValue
                      )

                      if (onSelect && selectedFramework) {
                        onSelect(selectedFramework.id)
                      }
                    }}
                  >
                    {framework.label}
                    <Check
                      className={cn(
                        "ml-auto",
                        value === framework.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                </div>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
