import { ChartContext, useChart } from "@common/hooks/use-chart"
import { useAppSelector } from "@common/store/hooks"
import {
  getGraphWidth,
  getHeight,
} from "@common/store/selectors/chart-display"
import { memo, use, useMemo } from "react"

const Grid = memo(() => {
  const { id } = use(ChartContext)
  const { getAbsYCoord } = useChart()
  const width = useAppSelector((state) => getGraphWidth(state))
  const height = useAppSelector((state) => getHeight(state, id))

  const gridLines = useMemo(() => {
    if (!width || !height) return []

    // RSI reference levels: 30 (oversold), 50 (neutral), 70 (overbought)
    const referenceLevels = [30, 50, 70]

    return referenceLevels.map((level) => {
      const y = getAbsYCoord(level)
      return {
        y,
        level,
        isOverbought: level >= 70,
        isOversold: level <= 30,
        isNeutral: level === 50,
      }
    })
  }, [width, height, getAbsYCoord])

  if (!gridLines.length) return null

  return (
    <g>
      <line
        className="stroke-slate-600 stroke-4"
        x1={0}
        x2="100%"
        y1={0}
        y2={0}
      />
      {gridLines.map((line) => (
        <line
          key={line.level}
          x1={0}
          x2={width}
          y1={line.y}
          y2={line.y}
          className={`stroke-1 opacity-50 ${line.isOverbought
            ? "stroke-green-500"
            : line.isOversold
              ? "stroke-red-500"
              : "stroke-foreground"
            }`}
          strokeDasharray="2,2"
        />
      ))}
    </g>
  )
})

Grid.displayName = "common.components.rsi-chart.grid"

export default Grid
