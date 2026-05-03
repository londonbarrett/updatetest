import SVG from "@common/components/charts/local-svg"
import { useLocalChart } from "@components/charts/use-local-chart"
import { Candle as CandleType, MouseCoords } from "@types"
import clsx from "clsx"
import { memo, MouseEvent, ReactNode, useCallback } from "react"
import Candle from "./candle"

export type ChartProps = {
  children?: ReactNode
  className?: string
  data: CandleType[]
  onClick?: (mouseCoords: MouseCoords) => void
}

const Chart = memo(
  ({ className, data, children, onClick }: ChartProps) => {
    const { columnWidth, setMouseCoords, mouseCoords } = useLocalChart()

    const clickHandler = useCallback(
      () => onClick?.(mouseCoords),
      [onClick, mouseCoords],
    )

    const mouseMoveHandler = useCallback(
      (event: MouseEvent<SVGSVGElement>) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top
        const candleIndex = Math.floor(x / columnWidth)
        const candle = data[candleIndex] || undefined
        setMouseCoords({ x, y, index: candleIndex, candle })
      },
      [setMouseCoords, columnWidth, data],
    )

    return (
      <SVG
        className={clsx(
          "bg-slate-900 border border-gray-300 h-full rounded-md touch-none w-full",
          className,
        )}
        onClick={clickHandler}
        onMouseMove={mouseMoveHandler}
      >
        <g>
          {data.map((candle, i) => (
            <Candle
              data={candle}
              key={candle.time}
              x={columnWidth * i + columnWidth * 0.15}
            />
          ))}
        </g>
        {children}
      </SVG>
    )
  },
)

Chart.displayName = "lib.admin.editor.chart.chart"

export default Chart
