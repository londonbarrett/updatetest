
import { ChartContext, useChart } from "@common/hooks/use-chart"
import { useAppSelector } from "@common/store/hooks"
import { getValueAxisWidth, getHeight, getGraphWidth, getMouseCoords } from "@common/store/selectors/chart-display"
import { memo, use, useMemo } from "react"
import { ValueLegend } from "../charts/value-legend"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"

const ValueAxis = memo(() => {
  const { id } = use(ChartContext)
  const formatCurrency = useAppSelector(getCurrencyFormatter)
  const { getAbsYCoord, getValueAt } = useChart()
  const graphWidth = useAppSelector((state) => getGraphWidth(state))
  const height = useAppSelector((state) => getHeight(state, id))
  const width = useAppSelector((state) => getValueAxisWidth(state))
  const mouseCoords = useAppSelector(getMouseCoords)

  const axisLabels = useMemo(() => {
    if (!height) return []

    const valueLevels = [30, 50, 70]

    return valueLevels.map((value) => ({
      y: getAbsYCoord(value),
      value,
      isOverbought: value >= 70,
      isOversold: value <= 30,
    }))
  }, [height, getAbsYCoord])

  if (!axisLabels.length) return null

  return (
    <g transform={`translate(${graphWidth})`}>
      <line
        className="stroke-slate-600 stroke-2"
        x1={0}
        x2={0}
        y1={0}
        y2="100%"
      />
      {axisLabels.map((label) => (
        <text
          className={`text-2xs select-none ${label.isOverbought
            ? "fill-green-500"
            : label.isOversold
              ? "fill-red-500"
              : "fill-foreground"
            }`}
          key={label.value}
          x={width / 2}
          y={label.y + 4}
          textAnchor="middle"
        >
          {label.value}
        </text>
      ))}
      <ValueLegend
        label={formatCurrency(getValueAt(mouseCoords.y))}
        type="VALUE"
        value={mouseCoords.y}
      />
    </g>
  )
})

ValueAxis.displayName = "common.components.rsi-chart.value-axis"

export default ValueAxis
