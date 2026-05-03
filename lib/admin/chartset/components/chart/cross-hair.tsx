import { useLocalChart } from "@components/charts/use-local-chart"
import { TimeLegend } from "@common/components/charts/time-axis/time-legend"
import { memo } from "react"
import { formatDateForDisplay } from "../../utils/date"

type CrossHairProps = {
  UTCOffset: number
}

const CrossHair = memo(({ UTCOffset }: CrossHairProps) => {
  const { mouseCoords, columnWidth, width, height } = useLocalChart()

  if (mouseCoords.x + mouseCoords.y === 0) {
    return null
  }

  // Prevent division by zero or NaN values
  if (!columnWidth || columnWidth === 0) {
    return null
  }

  const snappedPosition =
    Math.floor(
      mouseCoords.x < width
        ? mouseCoords.x / columnWidth
        : (width - columnWidth) / columnWidth,
    ) *
    columnWidth +
    columnWidth / 2

  return (
    <g>
      <line
        className="stroke-indigo-200 [stroke-dasharray:3]"
        x1={0}
        x2={width}
        y1={mouseCoords.y}
        y2={mouseCoords.y}
      />
      <line
        className="stroke-indigo-200 [stroke-dasharray:3]"
        x1={snappedPosition}
        x2={snappedPosition}
        y1={0}
        y2={height}
      />
      <TimeLegend
        label={formatDateForDisplay(
          mouseCoords.candle?.time ?? "2025-09-16T12:30:00Z",
          UTCOffset,
        )}
        x={
          snappedPosition - 70 <= 0
            ? 70
            : snappedPosition + 70 >= width
              ? width - 70
              : snappedPosition
        }
        y={2}
      />
    </g>
  )
})

CrossHair.displayName = "lib.admin.editor.chart.cross-hair"

export default CrossHair
