"use client"

import { useEffect, useRef } from "react"

export type GoogleAdSenseProps = {
  adSlot: string
  adFormat?: string
  fullWidthResponsive?: boolean
}

export function GoogleAdSense({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
}: GoogleAdSenseProps) {
  const adRef = useRef<HTMLModElement>(null)
  const loaded = useRef(false)

  useEffect(() => {
    const element = adRef.current
    if (!element || loaded.current) return

    try {
      // Only load if this element doesn't already have ads
      if (!element.querySelector('iframe')) {
        (window as any).adsbygoogle?.push({})
        loaded.current = true
      }
    } catch (err) {
      console.error("AdSense error:", err)
    }
  }, [])

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-6219560059781101"
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive.toString()}
    />
  )
}
