import { useSound } from "@hooks/use-sound"
import { init as initChartData, pushCandle } from "@store/chart-data"
import {
  addPin,
  addScore,
  initGame,
  resetBillboard,
  resetTimer,
  restartGame,
  setStatus,
} from "@store/game-session"
import { useAppDispatch, useAppSelector } from "@store/hooks"
import { getCandleCount, getData } from "@store/selectors/chart-data"
import {
  getChartIndex,
  getCharts,
  getCurrentChart,
  getGameStatus,
} from "@store/selectors/game-session"
import {
  getEntry,
  getOperation,
  getPosition,
  getResult,
  getStopLoss,
  getTakeProfit,
} from "@store/selectors/trading"
import {
  setResult as setGameResult,
  setInitialEntry,
  setPosition,
} from "@store/trading"
import { ChartSet, GameAction } from "@types"
import { useCallback, useEffect, useRef } from "react"
import { useTimer } from "./use-timer"

const fastSeq = 5
const slowSeq = 50

// BEWARE: This hook should only be used in the game index component
// TODO: take resume function out of this hook
export const useGame = (game: ChartSet) => {
  useTimer()

  const dispatch = useAppDispatch()

  // Use individual selectors instead of composite hooks
  const candleCount = useAppSelector(getCandleCount)
  const charts = useAppSelector(getCharts)
  const chartIndex = useAppSelector(getChartIndex)
  const currentChart = useAppSelector(getCurrentChart)
  const data = useAppSelector(getData)
  const status = useAppSelector(getGameStatus)

  const entry = useAppSelector(getEntry)
  const operation = useAppSelector(getOperation)
  const result = useAppSelector(getResult)
  const position = useAppSelector(getPosition)
  const stopLoss = useAppSelector(getStopLoss)
  const takeProfit = useAppSelector(getTakeProfit)

  const playSound = useSound()
  const candleTimer = useRef<(action: GameAction) => void>(() => null)

  candleTimer.current = (action: GameAction) => {
    if (action === "START") {
      if (candleCount < currentChart?.breakpoint - 1) {
        dispatch(pushCandle())
        dispatch(setStatus("START"))
        setTimeout(candleTimer.current, slowSeq, action)
      } else {
        dispatch(setStatus("INPUT"))
        dispatch(
          setInitialEntry(
            data[currentChart?.breakpoint - 1]?.close || 0,
          ),
        )
      }
    }
    if (action === "REVEAL") {
      if (candleCount < data.length) {
        dispatch(pushCandle())
        dispatch(setStatus("REVEAL"))
        setTimeout(candleTimer.current, fastSeq, action)
      } else {
        if (position && !result) {
          const score =
            operation === "BUY"
              ? data[data.length - 1]?.close - position
              : position - data[data.length - 1]?.close
          setResult(score)
        }
        // TODO: Improve finish logic, status is redundant
        if (chartIndex < charts.length - 1) {
          dispatch(setStatus("STEADY"))
        } else {
          setTimeout(() => {
            dispatch(setStatus("FINISHED"))
          }, 1000)
        }
      }
    }
  }

  const resume = useCallback(() => {
    setTimeout(candleTimer.current, fastSeq, "REVEAL")
  }, [])

  const start = useCallback(() => {
    if (status === "STEADY" && !candleCount) {
      setTimeout(candleTimer.current, slowSeq, "START")
    }
  }, [candleCount, status])

  // TODO: Candidate for a thunk action
  const setResult = useCallback(
    (value: number) => {
      dispatch(
        addScore({
          entry,
          result: value,
          stopLoss: stopLoss || 0,
          takeProfit: takeProfit || 0,
        }),
      )
      dispatch(setGameResult(value))
    },
    [dispatch, entry, stopLoss, takeProfit],
  )

  // TODO: should be part of the hook? maybe a ref?
  useEffect(() => {
    if (currentChart) {
      dispatch(initChartData(currentChart.data))
    }
  }, [currentChart, dispatch])

  // TODO: should be part of the hook? maybe a ref?
  useEffect(() => {
    if (data.length) start()
  }, [data, start])

  useEffect(() => {
    if (status === "REVEAL") {
      const high = data[candleCount - 1]?.high ?? 0
      const low = data[candleCount - 1]?.low ?? 0

      // Sets position
      if (!position) {
        const initial = data[currentChart?.breakpoint - 1]?.close || 0
        if (entry === initial) {
          dispatch(setPosition(entry))
          playSound("position")
        } else if (entry < initial) {
          if (low <= entry || high <= entry) {
            dispatch(setPosition(entry))
            playSound("position")
          }
        } else {
          if (high >= entry || low >= entry) {
            dispatch(setPosition(entry))
            playSound("position")
          }
        }
      }
      // Sets result
      if (
        position &&
        typeof result === "undefined" &&
        candleCount < data.length
      ) {
        if (operation === "BUY") {
          if (takeProfit && high > takeProfit) {
            setResult(takeProfit - position)
          } else if (stopLoss && low < stopLoss) {
            setResult(stopLoss - position)
          }
        } else if (operation === "SELL") {
          if (takeProfit && low < takeProfit) {
            setResult(position - takeProfit)
          } else if (stopLoss && high > stopLoss) {
            setResult(position - stopLoss)
          }
        }
      }
    }
  }, [
    candleCount,
    currentChart,
    data,
    entry,
    operation,
    position,
    result,
    status,
    stopLoss,
    takeProfit,
  ])

  // TODO: Should result be replaced with score?
  useEffect(() => {
    if (result && result > 0) {
      playSound("tp")
      dispatch(addPin({ id: Date.now(), value: result }))
    }
    if (result && result < 0) {
      playSound("sl")
      dispatch(addPin({ id: Date.now(), value: result }))
    }
  }, [dispatch, playSound, result])

  // TODO: Candidate for a thunk action
  useEffect(() => {
    dispatch(initGame(game))
    dispatch(resetTimer())
    dispatch(resetBillboard())
    // Start the game immediately by setting chartIndex to 0
    dispatch(restartGame())

    return () => {
      dispatch(restartGame())
    }
  }, [dispatch, game])

  return {
    candleCount,
    resume,
  }
}
