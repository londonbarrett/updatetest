import { memo } from "react"
import { GoogleAdSense } from "./google-adsense"

export type HorizontalAdProps = {
  size?: "small" | "medium" | "large"
}

const HorizontalAd = memo(
  ({ size = "medium" }: HorizontalAdProps) => {
    return (
      <div
        className={`bg-white`}
        style={{
          width:
            size === "small"
              ? "468px"
              : size === "medium"
                ? "728px"
                : "970px",
          height: size === "small" ? "60px" : "90px",
        }}
      >
        <GoogleAdSense
          adSlot="2227939328"
          adFormat="auto"
          fullWidthResponsive={true}
        />
      </div>
    )
  },
)

HorizontalAd.displayName = "components.adsense.horizontal-ad"

export default HorizontalAd
