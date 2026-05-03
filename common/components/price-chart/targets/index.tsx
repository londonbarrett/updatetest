import { ChartContext, useChart } from "@hooks/use-chart"
import { useAppDispatch, useAppSelector } from "@store/hooks"
import {
  getGraphWidth,
  getHeight,
  getMouseCoords,
} from "@store/selectors/chart-display"
import { getGameStatus } from "@store/selectors/game-session"
import {
  getEntry,
  getOperation,
  getStopLoss,
  getTakeProfit,
} from "@store/selectors/trading"
import { setEntry, setStopLoss, setTakeProfit } from "@store/trading"
import clsx from "clsx"
import {
  memo,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { TargetHandler } from "./target-handler"

export const Targets = memo(() => {
  const { id } = use(ChartContext)
  const [moving, setMoving] = useState(false)
  const { getValueAt, getAbsYCoord } = useChart()
  const dispatch = useAppDispatch()
  const entry = useAppSelector(getEntry)
  const height = useAppSelector((state) => getHeight(state, id))
  const mouseCoords = useAppSelector(getMouseCoords)
  const operation = useAppSelector(getOperation)
  const status = useAppSelector(getGameStatus)
  const stopLoss = useAppSelector(getStopLoss) || 0
  const takeProfit = useAppSelector(getTakeProfit) || 0
  const graphWidth = useAppSelector(getGraphWidth)

  // Track the initial position when dragging starts
  const initialY = useRef<number | null>(null)
  const hasMoved = useRef(false)

  const startHandler = useCallback(() => {
    setMoving(true)
    initialY.current = mouseCoords.y
    hasMoved.current = false
  }, [mouseCoords.y])

  const endHandler = useCallback(() => {
    setMoving(false)
    initialY.current = null
    hasMoved.current = false
  }, [])

  const moveHandler = useCallback(() => {
    if (status === "INPUT" && moving && initialY.current !== null) {
      // Only update if we've moved a minimum distance to prevent jumps
      const deltaY = Math.abs(mouseCoords.y - initialY.current)
      if (deltaY > 5 || hasMoved.current) {
        hasMoved.current = true
        dispatch(
          setEntry({
            entry: getValueAt(mouseCoords.y),
            SLDiff: stopLoss - entry,
            TPDiff: takeProfit - entry,
          }),
        )
      }
    }
  }, [
    dispatch,
    entry,
    getValueAt,
    mouseCoords.y,
    moving,
    status,
    stopLoss,
    takeProfit,
  ])

  useEffect(() => {
    if (moving && status === "INPUT") {
      moveHandler()
    }
  }, [mouseCoords.y, moving, status, moveHandler])

  const stopLossChangeHandler = useCallback(
    (value: number) => {
      const newValue = getValueAt(value)
      if (operation === "BUY" && newValue < entry) {
        dispatch(setStopLoss(newValue))
      } else if (operation === "SELL" && newValue > entry) {
        dispatch(setStopLoss(newValue))
      }
    },
    [dispatch, entry, getValueAt, operation],
  )

  const takeProfitChangeHandler = useCallback(
    (value: number) => {
      const newValue = getValueAt(value)
      dispatch(setTakeProfit(newValue))
    },
    [dispatch, getValueAt],
  )

  return (
    <g
      className={clsx(
        moving && status === "INPUT" && "cursor-grabbing",
      )}
      height={height}
      width={graphWidth}
    >
      {moving && status === "INPUT" && (
        <rect
          onMouseMove={moveHandler}
          onTouchMove={moveHandler}
          onMouseUp={endHandler}
          onTouchEnd={endHandler}
          fill="rgba(0,0,0,.1)"
          height={height}
          width={graphWidth}
          x={0}
          y={0}
        />
      )}
      <g transform={`translate(0, ${getAbsYCoord(entry)})`}>
        <line
          className="stroke-foreground stroke-2"
          x1={0}
          x2={graphWidth}
          y1={0}
          y2={0}
        />
        <rect
          className={clsx(
            "fill-transparent touch-none",
            status === "INPUT" && "cursor-grab",
          )}
          height={10}
          onMouseDown={startHandler}
          onMouseUp={endHandler}
          onTouchStart={startHandler}
          onTouchEnd={endHandler}
          width={graphWidth}
          x={0}
          y={-5}
        />
      </g>
      {takeProfit !== entry && (
        <TargetHandler
          onChange={stopLossChangeHandler}
          type="SL"
          value={stopLoss}
        />
      )}
      {takeProfit && (
        <TargetHandler
          onChange={takeProfitChangeHandler}
          type="TP"
          value={takeProfit}
        />
      )}
    </g>
  )
})

Targets.displayName = "game.components.targets"
