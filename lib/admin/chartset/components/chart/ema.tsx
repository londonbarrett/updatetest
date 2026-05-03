import { useLocalChart } from "@components/charts/use-local-chart"
import { Candle } from "@types"
import clsx from "clsx"
import { memo, useMemo } from "react"

export type EMAProps = {
  candles: Candle[]
}

const EMA = memo(({ candles }: EMAProps) => {
  const { columnWidth, getAbsYCoord } = useLocalChart()

  // Create path data for the EMA line
  const emaPathData = useMemo(() => {
    const validEmaPoints = candles
      .map((candle, index) => {
        // Check if candle has EMA data and it's a valid number
        if (candle.EMA_200 && !isNaN(candle.EMA_200) && candle.EMA_200 !== 0) {
          const x = columnWidth * index + columnWidth * 0.5 // Center of candle
          const y = getAbsYCoord(candle.EMA_200)
          return `${index === 0 ? "M" : "L"} ${x} ${y}`
        }
        return null
      })
      .filter(Boolean)

    const pathData = validEmaPoints.join(" ")
    return pathData
  }, [candles, columnWidth, getAbsYCoord])

  // Don't render if no valid EMA data
  if (!emaPathData || emaPathData === "") {
    return null
  }

  return (
    <g className="ema-line">
      <path
        className={clsx(
          "fill-none stroke-2",
          "stroke-orange-400 opacity-90",
        )}
        d={emaPathData}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </g>
  )
})

EMA.displayName = "lib.admin.editor.chart.ema"

export default EMA
