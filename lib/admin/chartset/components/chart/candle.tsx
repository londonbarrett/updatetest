import { useChartDimensions } from "@components/charts/use-local-chart"
import { Candle as CandleType } from "@types"
import clsx from "clsx"
import { memo } from "react"

export type CandleProps = {
  data: CandleType
  x: number
}

const Candle = memo(({ data, x }: CandleProps) => {
  const { candleWidth, getAbsYCoord } = useChartDimensions()

  const up = data.close > data.open
  const barTop = getAbsYCoord(up ? data.close : data.open)
  const barBottom = getAbsYCoord(up ? data.open : data.close)
  const barHeight = Math.abs(barBottom - barTop)
  const wickBottom = getAbsYCoord(data.low)
  const wickTop = getAbsYCoord(data.high)

  return (
    <g className="[transform-box: content-box] animate-in">
      <rect
        className={clsx(
          "stroke-1",
          up
            ? "fill-teal-400 stroke-teal-700"
            : "fill-rose-400 stroke-rose-700",
        )}
        height={barHeight}
        width={Math.abs(candleWidth)}
        x={x}
        y={Math.min(barTop, barBottom)}
      />
      <line
        className={clsx(
          "stroke-1",
          up ? "stroke-teal-700" : "stroke-rose-700",
        )}
        x1={x + Math.abs(candleWidth) / 2}
        x2={x + Math.abs(candleWidth) / 2}
        y1={barTop}
        y2={wickTop}
      />
      <line
        className={clsx(
          "stroke-1",
          up ? "stroke-teal-700" : "stroke-rose-700",
        )}
        x1={x + candleWidth / 2}
        x2={x + candleWidth / 2}
        y1={barBottom}
        y2={wickBottom}
      />
    </g>
  )
})

Candle.displayName = "lib.admin.editor.chart.candle"

export default Candle
