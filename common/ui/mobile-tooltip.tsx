"use client"

import * as React from "react"
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

type MobileTooltipProps = {
  children: React.ReactNode
  content: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  className?: string
  sideOffset?: number
}

export function MobileTooltip({
  children,
  content,
  side = "top",
  className,
  sideOffset = 4
}: MobileTooltipProps) {
  const [isOpen, setIsOpen] = React.useState(false)
  const timeoutRef = React.useRef<NodeJS.Timeout | undefined>(undefined)

  const handleTouchStart = React.useCallback((event: React.TouchEvent) => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Prevent default to avoid triggering hover
    event.preventDefault()
    setIsOpen(true)
  }, [])

  const handleTouchEnd = React.useCallback(() => {
    // Close tooltip after a delay on touch end
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 2000)
  }, [])

  const handleClick = React.useCallback((event: React.MouseEvent) => {
    // For desktop clicks, toggle the tooltip
    event.preventDefault()
    setIsOpen(prev => !prev)
  }, [])

  // Clean up timeout on unmount
  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <Tooltip open={isOpen} onOpenChange={setIsOpen}>
      <TooltipTrigger asChild>
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={handleClick}
          className="cursor-help"
        >
          {children}
        </div>
      </TooltipTrigger>
      <TooltipContent
        side={side}
        className={className}
        sideOffset={sideOffset}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  )
}
