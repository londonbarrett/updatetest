import { createSelector } from "@reduxjs/toolkit"
import { RootState } from "../index"

// Individual selectors
export const getCharts = (state: RootState) => state.gameSession.charts
export const getChartIndex = (state: RootState) =>
  state.gameSession.chartIndex
export const getGameInfo = (state: RootState) => state.gameSession.info
export const getGameScore = (state: RootState) =>
  state.gameSession.score
export const getGameStatus = (state: RootState) =>
  state.gameSession.status
export const getTimerPartials = (state: RootState) =>
  state.gameSession.partials
export const getCurrentPartial = (state: RootState) =>
  state.gameSession.partials[state.gameSession.partials.length - 1]
export const getPins = (state: RootState) => state.gameSession.pins

// Computed selectors
export const getTotalTime = createSelector(
  [getTimerPartials],
  (partials) =>
    partials.reduce(
      (acc, partial) =>
        acc + (partial.end ? partial.end - partial.start : 0),
      0,
    ),
)

export const getCurrentChart = createSelector(
  [getCharts, getChartIndex],
  (charts, chartIndex) => charts[chartIndex],
)

export const getTotalCharts = createSelector(
  [getCharts],
  (charts) => charts.length,
)

export const isLastChart = createSelector(
  [getChartIndex, getTotalCharts],
  (chartIndex, totalCharts) => chartIndex === totalCharts - 1,
)

export const isGameStarted = createSelector(
  [getChartIndex],
  (chartIndex) => chartIndex >= 0,
)

export const isGameFinished = createSelector(
  [getGameStatus],
  (status) => status === "FINISHED",
)

export const getTotalScore = createSelector([getGameScore], (score) =>
  score.reduce((acc, s) => acc + s.result, 0),
)

// Status flags
export const isSteady = createSelector(
  [getGameStatus],
  (status) => status === "STEADY",
)
export const isInput = createSelector(
  [getGameStatus],
  (status) => status === "INPUT",
)
export const isReveal = createSelector(
  [getGameStatus],
  (status) => status === "REVEAL",
)
export const isStart = createSelector(
  [getGameStatus],
  (status) => status === "START",
)
export const canProceed = createSelector(
  [getGameStatus],
  (status) => status === "STEADY" || status === "INPUT",
)

export const getCurrencyFormatter = createSelector(
  [getGameInfo],
  (gameInfo) =>
    (value: number, style: "currency" | "decimal" = "decimal") => {
      const decimalPlaces = gameInfo?.category === "FOREX" ? 5 : 2

      const options = {
        currency: "USD",
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
        style,
      }
      return Intl.NumberFormat("en-US", options).format(value)
    },
)
