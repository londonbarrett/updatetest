import { formatDateForDisplay } from "@common/util/date"
import { TimeLegend } from "./time-legend"
import { useAppSelector } from "@store/hooks"
import {
  getMouseCoords,
  getGraphWidth,
  getColumnWidth,
} from "@store/selectors/chart-display"
import { getData } from "@store/selectors/chart-data"
import { getUtcOffset } from "@common/store/preferences"
import { memo } from "react"

const TimeAxis = memo(() => {
  const mouseCoords = useAppSelector(getMouseCoords)
  const utcOffset = useAppSelector(getUtcOffset)
  const graphWidth = useAppSelector(getGraphWidth)
  const columnWidth = useAppSelector(getColumnWidth)
  const data = useAppSelector(getData)

  const snappedPosition =
    Math.floor(
      (mouseCoords.x || 0) < graphWidth
        ? (mouseCoords.x || 0) / columnWidth
        : (graphWidth - columnWidth) / columnWidth,
    ) *
    columnWidth +
    columnWidth / 2

  return (
    <svg
      className="bg-background h-full touch-none w-full"
      height="100%"
      width="100%"
    >
      <line
        className="stroke-slate-600 stroke-4"
        x1={0}
        x2="100%"
        y1={0}
        y2={0}
      />
      <TimeLegend
        label={formatDateForDisplay(
          mouseCoords.candle ? mouseCoords.candle.time : data[data.length - 1]?.time,
          utcOffset,
        )}
        x={
          snappedPosition - 70 <= 0
            ? 70
            : snappedPosition + 70 >= graphWidth
              ? graphWidth - 70
              : snappedPosition
        }
        y={2}
      />
      <line
        className="stroke-slate-600 stroke-2"
        x1={graphWidth}
        x2={graphWidth}
        y1={0}
        y2="100%"
      />
    </svg>
  )
})

export default TimeAxis
