import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type TextProps = {
  children: ReactNode
  className?: string
}

export function HeadingText({ children, className }: TextProps) {
  return (
    <h1 className={cn("text-2xl font-semibold", className)}>
      {children}
    </h1>
  )
}

export function DescriptionText({ children, className }: TextProps) {
  return (
    <p className={cn("text-muted-foreground text-sm", className)}>
      {children}
    </p>
  )
}
