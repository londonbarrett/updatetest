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

type RSILineProps = {
  data: Candle[]
}

const Line = memo(({ data }: RSILineProps) => {
  const { id } = use(ChartContext)
  const { getAbsYCoord } = useChart()
  const candleCount = useAppSelector(getCandleCount)
  const height = useAppSelector((state) => getHeight(state, id))
  const columnWidth = useAppSelector(getColumnWidth)

  const linePath = useMemo(() => {
    if (!data.length || !columnWidth || !height) return ""

    const validRSIData = data.slice(0, candleCount)
      .map((candle, index) => ({
        x: columnWidth * index + columnWidth * 0.5,
        y: getAbsYCoord(candle.RSI),
        rsi: candle.RSI,
      }))
      .filter((point) => !isNaN(point.rsi) && point.rsi !== 0)

    if (validRSIData.length === 0) return ""

    const lineGenerator = d3
      .line<{ x: number; y: number }>()
      .x((d) => d.x)
      .y((d) => d.y)
      .curve(d3.curveMonotoneX)

    return lineGenerator(validRSIData) || ""
  }, [candleCount, data, columnWidth, height, getAbsYCoord])

  if (!linePath) return null

  return (
    <path
      className="stroke-blue-500 fill-none stroke-1"
      d={linePath}
    />
  )
})

Line.displayName = "common.components.rsi-chart.line"

export default Line
