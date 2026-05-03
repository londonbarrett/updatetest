import { useChartDimensions } from "@components/charts/use-local-chart"
import { MouseCoords } from "@types"
import { memo } from "react"

export type BreakpointProps = {
  value?: MouseCoords
}

const Breakpoint = memo(({ value }: BreakpointProps) => {
  const { columnWidth, getAbsYCoord } = useChartDimensions()
  return (
    <g>
      <line
        className="stroke-foreground"
        x1={value ? value.index * columnWidth + columnWidth / 2 : 0}
        y1={0}
        x2={value ? value.index * columnWidth + columnWidth / 2 : 0}
        y2="100%"
      />
      <line
        className="stroke-foreground"
        x1={0}
        y1={value?.candle?.close ? getAbsYCoord(value.candle?.close) : 0}
        x2="100%"
        y2={value?.candle?.close ? getAbsYCoord(value.candle?.close) : 0}
      />
    </g>
  )
})

Breakpoint.displayName = "lib.admin.editor.chart.breakpoint"

export default Breakpoint