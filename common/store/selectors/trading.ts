import { createSelector } from "@reduxjs/toolkit"
import { getGameStatus } from "./game-session"
import { RootState } from "../index"

// Individual selectors for trading state
export const getEntry = (state: RootState) => state.trading.entry || 0
export const getOperation = (state: RootState) =>
  state.trading.operation
export const getPosition = (state: RootState) => state.trading.position
export const getResult = (state: RootState) => state.trading.result
export const getStopLoss = (state: RootState) => state.trading.stopLoss
export const getTakeProfit = (state: RootState) =>
  state.trading.takeProfit
export const getTargetAlert = (state: RootState) =>
  state.trading.targetAlert

// Computed selectors for trade setup
export const hasEntry = createSelector([getEntry], (entry) => entry > 0)
export const hasStopLoss = createSelector(
  [getStopLoss],
  (stopLoss) => stopLoss !== undefined,
)
export const hasTakeProfit = createSelector(
  [getTakeProfit],
  (takeProfit) => takeProfit !== undefined,
)
export const isTradeComplete = createSelector(
  [hasEntry, hasStopLoss, hasTakeProfit],
  (hasEntry, hasStopLoss, hasTakeProfit) =>
    hasEntry && hasStopLoss && hasTakeProfit,
)

export const getRiskRewardRatio = createSelector(
  [getEntry, getStopLoss, getTakeProfit],
  (entry, stopLoss, takeProfit) => {
    if (!stopLoss || !takeProfit || !entry) return 0
    const risk = Math.abs(stopLoss - entry)
    const reward = Math.abs(takeProfit - entry)
    return risk > 0 ? reward / risk : 0
  },
)

export const isLong = createSelector(
  [getOperation],
  (operation) => operation === "BUY",
)
export const isShort = createSelector(
  [getOperation],
  (operation) => operation === "SELL",
)
export const hasPosition = createSelector(
  [getPosition],
  (position) => position !== undefined,
)
export const hasResult = createSelector(
  [getResult],
  (result) => result !== undefined,
)

// Computed selectors for trade execution
export const isExecuted = createSelector(
  [getPosition],
  (position) => position !== undefined,
)
export const isCompleted = createSelector(
  [getResult],
  (result) => result !== undefined,
)
export const isProfitable = createSelector([getResult], (result) =>
  result !== undefined ? result > 0 : false,
)
export const isLoss = createSelector([getResult], (result) =>
  result !== undefined ? result < 0 : false,
)
export const isBreakEven = createSelector([getResult], (result) =>
  result !== undefined ? result === 0 : false,
)
export const getProfitLoss = createSelector(
  [getResult],
  (result) => result || 0,
)
export const getExecutionPrice = createSelector(
  [getPosition],
  (position) => position || 0,
)

// Computed selectors for target management
export const getStopLossPrice = createSelector(
  [getStopLoss],
  (stopLoss) => stopLoss || 0,
)
export const getTakeProfitPrice = createSelector(
  [getTakeProfit],
  (takeProfit) => takeProfit || 0,
)
export const getEntryPrice = createSelector(
  [getEntry],
  (entry) => entry,
)

export const hasValidTargets = createSelector(
  [hasStopLoss, hasTakeProfit],
  (hasStopLoss, hasTakeProfit) => hasStopLoss && hasTakeProfit,
)

export const getStopLossDistance = createSelector(
  [getEntry, getStopLoss],
  (entry, stopLoss) => (stopLoss ? Math.abs(stopLoss - entry) : 0),
)
export const getTakeProfitDistance = createSelector(
  [getEntry, getTakeProfit],
  (entry, takeProfit) =>
    takeProfit ? Math.abs(takeProfit - entry) : 0,
)

// Computed selectors for trade validation
export const isValidEntry = createSelector(
  [getEntry],
  (entry) => entry > 0,
)

export const isValidStopLoss = createSelector(
  [getEntry, getStopLoss, isLong],
  (entry, stopLoss, isLong) => {
    if (!stopLoss || !entry) return false
    if (isLong) return stopLoss < entry
    return stopLoss > entry
  },
)

export const isValidTakeProfit = createSelector(
  [getEntry, getTakeProfit, isLong],
  (entry, takeProfit, isLong) => {
    if (!takeProfit || !entry) return false
    if (isLong) return takeProfit > entry
    return takeProfit < entry
  },
)

export const isTradeValid = createSelector(
  [isTradeComplete, getEntry, getStopLoss, getTakeProfit, isLong],
  (isTradeComplete, entry, stopLoss, takeProfit, isLong) => {
    if (!isTradeComplete || !stopLoss || !takeProfit || !entry)
      return false
    if (isLong) return stopLoss < entry && takeProfit > entry
    return stopLoss > entry && takeProfit < entry
  },
)

export const getShowTargets = createSelector(
  [getGameStatus, getEntry],
  (status, entry) =>
    status === "INPUT" ||
    status === "REVEAL" ||
    (status === "STEADY" && entry),
)
