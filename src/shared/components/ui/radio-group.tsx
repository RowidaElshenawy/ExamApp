"use client"

import * as React from "react"
import { CircleIcon } from "lucide-react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/shared/lib/utils/tailwind-cn"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  isCorrect,
  isSelected,
  ...props
}: {isCorrect:boolean;
    isSelected:boolean;
}&React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        `aspect-square size-4 shrink-0 rounded-full border ${isSelected?  "data-[state=checked]:border-red-600": "data-[state=checked]:border-blue-600"} border-gray-400 text-primary shadow-xs transition-[color,box-shadow] outline-none  focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-blue-600 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40`,
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon stroke="none" className={`${isSelected?"fill-red-600":isCorrect?"fill-none" :"fill-blue-600"} absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 `} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
