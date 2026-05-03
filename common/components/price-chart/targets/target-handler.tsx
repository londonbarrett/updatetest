import { ChartContext, useChart } from "@hooks/use-chart"
import { useAppSelector } from "@store/hooks"
import {
  getColumnWidth,
  getGraphWidth,
  getHeight,
} from "@store/selectors/chart-display"
import {
  getCurrentChart,
  getGameStatus,
} from "@store/selectors/game-session"
import {
  getEntry,
  getOperation,
  getTargetAlert,
} from "@store/selectors/trading"
import { TargetType } from "@types"
import clsx from "clsx"
import {
  MouseEvent,
  TouchEvent,
  memo,
  use,
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import Alert from "./alert"
import Label from "./label"

export type TargetHandlerProps = {
  onChange: (value: number) => void
  type: TargetType
  value: number
}

export const TargetHandler = memo(
  ({ onChange, type, value }: TargetHandlerProps) => {
    const { getYCoord, getYPosition, getAbsYCoord } = useChart()
    const { id, chartRef } = use(ChartContext)
    const [moving, setMoving] = useState(false)
    const [labelWidth, setLabelWidth] = useState(0)
    const [pointerX, setPointerX] = useState<number | null>(null)
    const graphWidth = useAppSelector(getGraphWidth)
    const columnWidth = useAppSelector(getColumnWidth)
    const currentChart = useAppSelector(getCurrentChart)
    const entry = useAppSelector(getEntry)
    const height = useAppSelector((state) => getHeight(state, id))
    const operation = useAppSelector(getOperation)
    const status = useAppSelector(getGameStatus)
    const targetAlert = useAppSelector(getTargetAlert)
    const valueRef = useRef<SVGTextElement | null>(null)
    const alertRef = useRef<SVGTextElement | null>(null)

    const startHandler = useCallback(() => {
      if (status === "INPUT") {
        setMoving(true)
      }
    }, [status])

    const moveHandler = useCallback(
      (event: MouseEvent | TouchEvent) => {
        if (status === "INPUT" && moving) {
          const clientY =
            "touches" in event
              ? event.touches[0]?.clientY
              : event.clientY

          const clientX =
            "touches" in event
              ? event.touches[0]?.clientX
              : event.clientX

          if (clientY !== undefined) {
            onChange(getYPosition(clientY))
          }

          if (clientX !== undefined && chartRef) {
            const rect = chartRef.getBoundingClientRect()
            const x = clientX - rect.left
            setPointerX(x)
          }
        }
      },
      [getYPosition, moving, onChange, status, chartRef],
    )

    const endHandler = useCallback(() => {
      setMoving(false)
    }, [])

    useLayoutEffect(
      () =>
        setLabelWidth(valueRef.current?.getClientRects()[0].width || 0),
      [value],
    )

    const position = useMemo(() => {
      return pointerX !== null
        ? pointerX -
        (currentChart.breakpoint * columnWidth + 20) -
        (labelWidth + 18) / 2
        : 0
    }, [pointerX, currentChart.breakpoint, columnWidth, labelWidth])

    return (
      <g
        onMouseDown={startHandler}
        onMouseMove={moveHandler}
        onMouseUp={endHandler}
        onTouchStart={startHandler}
        onTouchMove={moveHandler}
        onTouchEnd={endHandler}
        style={{ touchAction: "none" }}
        transform={`translate(0, ${getAbsYCoord(value)})`}
      >
        {moving && (
          <rect
            className={clsx(
              "[fill-opacity:.1]",
              type === "SL" ? "fill-rose-700" : "fill-teal-700",
            )}
            height={type === "SL" ? height : height * 2}
            width={graphWidth}
            x={0}
            y={
              type === "SL"
                ? operation === "BUY"
                  ? (getYCoord(entry) - getYCoord(value)) * -1
                  : -height + getYCoord(value) - getYCoord(entry)
                : -height
            }
          />
        )}
        {entry !== value && (
          <line
            className={
              type === "TP" ? "stroke-teal-200" : "stroke-pink-300"
            }
            stroke="white"
            x1={0}
            x2={graphWidth}
            y1={0}
            y2={0}
          />
        )}
        <g transform={`translate(${position}, 0)`}>
          {targetAlert.type === type && entry === value ? (
            <Alert
              breakpoint={currentChart.breakpoint}
              columnWidth={columnWidth}
              type={type}
              alertRef={alertRef}
              targetAlert={targetAlert}
            />
          ) : (
            <Label
              breakpoint={currentChart.breakpoint}
              columnWidth={columnWidth}
              entry={entry}
              labelWidth={labelWidth}
              moving={moving}
              status={status}
              type={type}
              value={value}
              valueRef={valueRef}
            />
          )}
        </g>
      </g>
    )
  },
)

TargetHandler.displayName = "game.components.target-handler"
