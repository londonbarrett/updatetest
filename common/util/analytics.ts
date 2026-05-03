import { ChartScore, TradingMetrics, TradeAnalysis } from "@types"

// Functional approach to analyze trades
const analyzeTrades = (scores: ChartScore[]): TradeAnalysis[] => {
  return scores.map((score) => {
    const isWin = score.result > 0
    const isLoss = score.result < 0
    const isBreakEven = score.result === 0

    const profitLoss = score.result
    const riskAmount = Math.abs(score.entry - score.stopLoss)
    const rewardAmount = Math.abs(score.takeProfit - score.entry)
    const riskRewardRatio =
      riskAmount > 0 ? rewardAmount / riskAmount : 0

    return {
      isWin,
      isLoss,
      isBreakEven,
      profitLoss,
      riskAmount,
      rewardAmount,
      riskRewardRatio,
    }
  })
}

const calculateRiskRewardRatio = (trades: TradeAnalysis[]): number => {
  const totalRisk = trades.reduce(
    (sum, trade) => sum + trade.riskAmount,
    0,
  )
  const totalReward = trades.reduce(
    (sum, trade) => sum + trade.rewardAmount,
    0,
  )
  return totalRisk > 0 ? totalReward / totalRisk : 0
}

const calculateMaxDrawdown = (scores: ChartScore[]): number => {
  let peak = 0
  let maxDrawdown = 0
  let runningTotal = 0

  for (const score of scores) {
    runningTotal += score.result
    if (runningTotal > peak) {
      peak = runningTotal
    }
    const drawdown = peak - runningTotal
    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown
    }
  }

  return maxDrawdown
}

const calculateProfitFactor = (trades: TradeAnalysis[]): number => {
  const grossProfit = trades
    .filter((t) => t.isWin)
    .reduce((sum, t) => sum + t.profitLoss, 0)
  const grossLoss = Math.abs(
    trades
      .filter((t) => t.isLoss)
      .reduce((sum, t) => sum + t.profitLoss, 0),
  )

  const result =
    grossLoss > 0
      ? grossProfit / grossLoss
      : grossProfit > 0
        ? 999.99
        : 0

  return result
}

const calculateSharpeRatio = (trades: TradeAnalysis[]): number => {
  if (trades.length < 2) return 0

  const returns = trades.map((t) => t.profitLoss)
  const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length
  const variance =
    returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) /
    returns.length
  const stdDev = Math.sqrt(variance)

  return stdDev > 0 ? mean / stdDev : 0
}

const calculateConsecutiveWins = (scores: ChartScore[]): number => {
  let maxConsecutive = 0
  let currentConsecutive = 0

  for (const score of scores) {
    if (score.result > 0) {
      currentConsecutive++
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive)
    } else {
      currentConsecutive = 0
    }
  }

  return maxConsecutive
}

const calculateConsecutiveLosses = (scores: ChartScore[]): number => {
  let maxConsecutive = 0
  let currentConsecutive = 0

  for (const score of scores) {
    if (score.result < 0) {
      currentConsecutive++
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive)
    } else {
      currentConsecutive = 0
    }
  }

  return maxConsecutive
}

const calculateExpectancy = (trades: TradeAnalysis[]): number => {
  if (trades.length === 0) return 0

  const totalProfit = trades
    .filter((t) => t.isWin)
    .reduce((sum, t) => sum + t.profitLoss, 0)
  const totalLoss = Math.abs(
    trades
      .filter((t) => t.isLoss)
      .reduce((sum, t) => sum + t.profitLoss, 0),
  )

  return (totalProfit - totalLoss) / trades.length
}

const calculateKellyCriterion = (
  winRate: number,
  riskRewardRatio: number,
): number => {
  if (riskRewardRatio <= 0) return 0
  return (winRate * riskRewardRatio - (1 - winRate)) / riskRewardRatio
}

const calculateCalmarRatio = (
  totalScore: number,
  maxDrawdown: number,
): number => {
  return maxDrawdown > 0 ? totalScore / maxDrawdown : 0
}

const getEmptyMetrics = (): TradingMetrics => {
  return {
    totalScore: 0,
    totalTrades: 0,
    winRate: 0,
    averageScore: 0,
    riskRewardRatio: 0,
    maxDrawdown: 0,
    profitFactor: 0,
    sharpeRatio: 0,
    bestTrade: 0,
    worstTrade: 0,
    consecutiveWins: 0,
    consecutiveLosses: 0,
    averageTimePerTrade: 0,
    totalTime: 0,
    expectancy: 0,
    kellyCriterion: 0,
    calmarRatio: 0,
  }
}

// Main function to calculate all metrics
export const calculateTradingMetrics = (
  scores: ChartScore[],
  totalTime: number = 0,
): TradingMetrics => {
  if (scores.length === 0) {
    return getEmptyMetrics()
  }

  const trades = analyzeTrades(scores)
  const wins = trades.filter((t) => t.isWin)
  const losses = trades.filter((t) => t.isLoss)

  const totalScore = scores.reduce(
    (sum, score) => sum + score.result,
    0,
  )
  const totalTrades = scores.length
  const winRate = totalTrades > 0 ? wins.length / totalTrades : 0
  const averageScore = totalTrades > 0 ? totalScore / totalTrades : 0

  // Risk metrics
  const riskRewardRatio = calculateRiskRewardRatio(trades)
  const maxDrawdown = calculateMaxDrawdown(scores)
  const profitFactor = calculateProfitFactor(trades)
  const sharpeRatio = calculateSharpeRatio(trades)

  // Performance metrics
  const bestTrade = Math.max(...scores.map((s) => s.result))
  const worstTrade = Math.min(...scores.map((s) => s.result))
  const consecutiveWins = calculateConsecutiveWins(scores)
  const consecutiveLosses = calculateConsecutiveLosses(scores)

  // Time metrics
  const averageTimePerTrade =
    totalTrades > 0 ? totalTime / totalTrades : 0

  // Advanced metrics
  const expectancy = calculateExpectancy(trades)
  const kellyCriterion = calculateKellyCriterion(
    winRate,
    riskRewardRatio,
  )
  const calmarRatio = calculateCalmarRatio(totalScore, maxDrawdown)

  return {
    totalScore,
    totalTrades,
    winRate,
    averageScore,
    riskRewardRatio,
    maxDrawdown,
    profitFactor,
    sharpeRatio,
    bestTrade,
    worstTrade,
    consecutiveWins,
    consecutiveLosses,
    averageTimePerTrade,
    totalTime,
    expectancy,
    kellyCriterion,
    calmarRatio,
  }
}

// Utility functions for formatting metrics
export const formatPercentage = (value: number): string => {
  return `${(value * 100).toFixed(1)}%`
}

export const formatRatio = (value: number): string => {
  return value.toFixed(2)
}

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`
}

export const getPerformanceGrade = (
  metrics: TradingMetrics,
): string => {
  const { winRate, profitFactor, sharpeRatio } = metrics

  if (winRate >= 0.7 && profitFactor >= 2.0 && sharpeRatio >= 1.5)
    return "A+"
  if (winRate >= 0.6 && profitFactor >= 1.5 && sharpeRatio >= 1.0)
    return "A"
  if (winRate >= 0.55 && profitFactor >= 1.2 && sharpeRatio >= 0.5)
    return "B"
  if (winRate >= 0.5 && profitFactor >= 1.0 && sharpeRatio >= 0.0)
    return "C"
  return "D"
}
