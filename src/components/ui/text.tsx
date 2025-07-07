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

export function SubtitleText({ children, className }: TextProps) {
  return (
    <h2 className={cn("text-lg font-medium text-muted-foreground", className)}>
      {children}
    </h2>
  )
}

export function DescriptionText({ children, className }: TextProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {children}
    </p>
  )
}
