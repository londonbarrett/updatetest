import { ChartContext, useChart } from "@common/hooks/use-chart"
import { useAppSelector } from "@common/store/hooks"
import { getCandleCount } from "@common/store/selectors/chart-data"
import {
  getColumnWidth,
  getHeight,
} from "@common/store/selectors/chart-display"
import { Candle } from "@types"
import * as d3 from "d3"
import { memo, use, useMemo } from "react"

type MovingAverageProps = {
  data: Candle[]
}

const MovingAverage = memo(({ data }: MovingAverageProps) => {
  const { id } = use(ChartContext)
  const { getAbsYCoord } = useChart()
  const candleCount = useAppSelector(getCandleCount)
  const columnWidth = useAppSelector(getColumnWidth)
  const height = useAppSelector((state) => getHeight(state, id))

  const linePath = useMemo(() => {
    if (!data.length || !columnWidth || !height) return ""

    const validRSIMAData = data.slice(0, candleCount)
      .map((candle, index) => ({
        x: columnWidth * index + columnWidth * 0.5,
        y: getAbsYCoord(candle.RSI_MA),
        rsiMA: candle.RSI_MA,
      }))
      .filter((point) => !isNaN(point.rsiMA) && point.rsiMA !== 0)

    if (validRSIMAData.length === 0) return ""

    const lineGenerator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX)

    return lineGenerator(validRSIMAData) || ""
  }, [candleCount, data, columnWidth, height, getAbsYCoord])

  if (!linePath) return null

  return (
    <path
      className="rsi-moving-average stroke-yellow-400 fill-none stroke-1"
      d={linePath}
    />
  )
})

MovingAverage.displayName = "common.components.rsi-chart.moving-average"

export default MovingAverage
