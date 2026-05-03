"use client"

import { useEffect, useState } from "react"

// Manual breakpoint values (in pixels) - these are the minimum widths
const BREAKPOINT_VALUES: Record<string, number> = {
  'xs': 0,     // 0px and up
  'sm': 384,   // 640px and up
  'md': 640,   // 768px and up
  'lg': 768,  // 1024px and up
  'xl': 1024,  // 1280px and up
  '2xl': 1280, // 1536px and up
}

// Function to get Tailwind breakpoint values
const getTailwindBreakpoint = (breakpoint: string): number => {
  return BREAKPOINT_VALUES[breakpoint] || 0
}

// Function to get the breakpoint name for a given width
const getBreakpointForWidth = (width: number): string => {
  if (typeof window === 'undefined') return 'xs'

  // Find the largest breakpoint that the width satisfies
  const breakpoints = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'] as const

  for (const bp of breakpoints) {
    const bpValue = getTailwindBreakpoint(bp)
    if (width >= bpValue) {
      return bp
    }
  }

  return 'xs' // fallback for very small screens
}

export function useIsMobile() {
  const [breakpoint, setBreakpoint] = useState<string>('xs')
  const [height, setHeight] = useState<number>(0)
  const [width, setWidth] = useState<number>(0)
  const [isMobile, setIsMobile] = useState<boolean>(false)

  useEffect(() => {
    const resizeHandler = () => {
      const currentWidth = window.innerWidth
      const currentHeight = window.innerHeight

      setWidth(currentWidth)
      setHeight(currentHeight)

      // Get the current breakpoint name for this width
      const currentBreakpoint = getBreakpointForWidth(currentWidth)
      setBreakpoint(currentBreakpoint)

      // Also check user agent for additional mobile detection
      const isMobileByUserAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      )

      setIsMobile(isMobileByUserAgent)
    }

    // Check immediately
    resizeHandler()

    // Listen for resize events
    window.addEventListener('resize', resizeHandler)

    // Listen for orientation change
    window.addEventListener('orientationchange', resizeHandler)

    return () => {
      window.removeEventListener('resize', resizeHandler)
      window.removeEventListener('orientationchange', resizeHandler)
    }
  }, [])

  return { isMobile, width, height, breakpoint }
}
