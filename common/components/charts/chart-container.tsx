import { ChartContext } from "@common/hooks/use-chart"
import {
  initChart,
  resizeChart,
  setMouseCoords,
} from "@common/store/chart-display"
import { useAppSelector } from "@common/store/hooks"
import {
  getColumnWidth,
  getWidth,
} from "@common/store/selectors/chart-display"
import { Candle } from "@types"
import * as d3 from "d3"
import {
  memo,
  MouseEvent,
  ReactNode,
  TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { useDispatch } from "react-redux"

export type ValueExtractor = (candle: Candle) => number[]

export type ChartContainerProps = {
  children: ReactNode
  data: Candle[]
  extractor: ValueExtractor
  id: string
}

export const ChartContainer = memo(
  ({ children, data, extractor, id }: ChartContainerProps) => {
    const dispatch = useDispatch()
    const chartRef = useRef<SVGSVGElement | null>(null)
    const width = useAppSelector(getWidth)
    const columnWidth = useAppSelector(getColumnWidth)
    const [zoom, setZoom] = useState(0.01)

    const getCandleAt = useCallback(
      (x: number) => {
        const i = Math.floor(x / columnWidth)
        return data[i]
      },
      [columnWidth, data],
    )

    const updateMouseCoords = useCallback(
      (clientX: number, clientY: number) => {
        const rect = chartRef.current?.getBoundingClientRect()
        if (rect) {
          const x = clientX - rect.left
          const y = clientY - rect.top
          const candle = getCandleAt(x)
          dispatch(
            setMouseCoords({
              candle,
              chartId: id,
              index: Math.floor(x / columnWidth),
              x,
              y,
            }),
          )
        }
      },
      [dispatch, getCandleAt, columnWidth],
    )

    const mouseMoveHandler = useCallback(
      (event: MouseEvent<SVGSVGElement>) => {
        updateMouseCoords(event.clientX, event.clientY)
      },
      [updateMouseCoords],
    )

    const touchMoveHandler = useCallback(
      (event: TouchEvent<SVGSVGElement>) => {
        if (event.touches.length > 0) {
          const touch = event.touches[0]
          updateMouseCoords(touch.clientX, touch.clientY)
        }
      },
      [updateMouseCoords],
    )

    useEffect(() => {
      const container = chartRef.current
      const observer = new ResizeObserver((entries) => {
        dispatch(
          resizeChart({
            id,
            height: entries[0].contentRect.height,
            width: entries[0].contentRect.width,
          }),
        )
      })

      if (container) {
        observer.observe(container)
      }

      return () => {
        if (container) {
          observer.unobserve(container)
        }
      }
    }, [dispatch])

    const wheelHandler = useCallback(
      (event: React.WheelEvent<SVGSVGElement>) => {
        let delta = zoom
        if (event.deltaY < 0) {
          delta = 0.002
        } else {
          delta = -0.002
        }
        if (zoom + delta > 0 && zoom + delta < 0.1) {
          setZoom((prev) => Number((prev + delta).toFixed(3)))
        }
      },
      [setZoom, zoom],
    )

    useEffect(() => {
      const allValues = data.flatMap((bar) => extractor(bar))
      const maxValue = Number(d3.max(allValues)) * (1 + zoom)
      const minValue = Number(d3.min(allValues)) * (1 - zoom)
      dispatch(initChart({ data, id, maxValue, minValue }))
    }, [dispatch, id, data, extractor, zoom])

    return (
      <ChartContext value={{ chartRef: chartRef.current, id }}>
        <svg
          className="bg-midnight-950 h-full touch-none w-full"
          height="100%"
          onMouseMove={mouseMoveHandler}
          onTouchMove={touchMoveHandler}
          onWheel={wheelHandler}
          ref={chartRef}
          width={width}
        >
          {children}
        </svg>
      </ChartContext>
    )
  },
)

ChartContainer.displayName = "common.components.charts.chart-container"

export default ChartContainer
