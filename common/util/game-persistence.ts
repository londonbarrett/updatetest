import {
  calculateTradingMetrics,
  getPerformanceGrade,
} from "@util/analytics"
import { saveGuestGame, GuestGameData } from "@util/local-storage"
import { ChartScore, ChartSetInfo } from "@types"

// Type for partial game info from Redux state
type PartialGameInfo = Partial<ChartSetInfo>

/**
 * Save game results for guest users
 */
export function saveGuestGameResults(
  scores: ChartScore[],
  totalTime: number,
  totalCharts: number,
  gameInfo: PartialGameInfo,
): void {
  if (!gameInfo.id) {
    throw new Error("Game ID is required for saving guest game results")
  }

  try {
    // Calculate metrics from raw scores
    const metrics = calculateTradingMetrics(scores, totalTime)
    const performanceGrade = getPerformanceGrade(metrics)

    const guestGameData: GuestGameData = {
      gameId: gameInfo.id,
      score: metrics.totalScore,
      performanceGrade,
      totalTime: Math.floor(totalTime),
      totalCharts,
      completedAt: new Date().toISOString(),
      scores: scores, // Store full raw score data for client-side analytics
      metrics: {
        totalScore: metrics.totalScore,
        averageScore: metrics.averageScore,
        winRate: metrics.winRate,
        riskRewardRatio: metrics.riskRewardRatio,
        maxDrawdown: metrics.maxDrawdown,
        profitFactor: metrics.profitFactor,
        sharpeRatio: metrics.sharpeRatio,
        bestTrade: metrics.bestTrade,
        worstTrade: metrics.worstTrade,
        consecutiveWins: metrics.consecutiveWins,
        consecutiveLosses: metrics.consecutiveLosses,
      },
    }

    saveGuestGame(guestGameData)
  } catch (error) {
    console.error("Failed to save guest game:", error)
    throw error
  }
}
