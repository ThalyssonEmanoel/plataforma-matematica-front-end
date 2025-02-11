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
import { useState } from "react"

const frameworks = [
  {
    value: "1º Ano",
    label: "1º Ano",
    id: 1
  },
  {
    value: "2º Ano",
    label: "2º Ano",
    id: 2
  },
  {
    value: "3º Ano",
    label: "3º Ano",
    id: 3
  },
  {
    value: "Graduação",
    label: "Graduação",
    id: 4
  }
]

export function ComboboxDemo({ onSelect, valueSelect}) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          data-test="filtrarAno"
          aria-expanded={open}
          className="w-[200px] justify-between h-10 border border-gray-300 "
        >
          {valueSelect
            ? frameworks.find((framework) => framework.id === valueSelect).value
            : "Filtrar por ano"}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search framework..." />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((framework) => (
                <div key={framework.value}>

                  <CommandItem
                    data-test={framework.value}
                    key={framework.value}
                    value={framework.value}
                    onSelect={(currentValue) => {
                      const selectedValue = currentValue == value ? "" : currentValue
                      setOpen(false)
                      setValue(selectedValue)

                      const selectedFramework = frameworks.find(
                        (framework) => framework.value == selectedValue
                      )

                      if (onSelect && selectedFramework) {
                        onSelect(selectedFramework.id) // Passa o `id` correspondente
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
