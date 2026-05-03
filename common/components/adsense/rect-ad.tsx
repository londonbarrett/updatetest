import { memo } from "react"
import { GoogleAdSense } from "./google-adsense"

export type RectAdProps = {
  size?: "small" | "medium" | "large" | "auto"
}

const RectAd = memo(({ size }: RectAdProps) => {
  return (
    <div
      style={{
        width: size === "small" ? "300px" : size === "medium" ? "468px" : "336px",
        height: size === "small" ? "250px" : size === "medium" ? "60px" : "90px",
      }}
    >
      <GoogleAdSense
        adSlot="9969104685"
        adFormat="auto"
        fullWidthResponsive={true}
      />
    </div>
  )
})

RectAd.displayName = "components.adsense.rect-ad"

export default RectAd
