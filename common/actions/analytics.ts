"use server"

import { desc, eq } from "drizzle-orm"
import db from "../../drizzle/db"
import { scores } from "../../drizzle/schema"
import { ChartScore, Score } from "@types"
import {
  calculateTradingMetrics,
  getPerformanceGrade,
} from "../util/analytics"

// TODO: Refactor file, the whole thing looks terrible

/**
 * Save authenticated user game results directly (create and complete in one operation)
 */
export async function saveAuthenticatedGame(
  userId: string,
  chartSetId: string,
  scoresArr: ChartScore[],
  totalTime: number,
  totalCharts: number,
): Promise<void> {
  // Validate user ID format
  if (!userId || typeof userId !== "string") {
    throw new Error("Invalid user ID")
  }

  // Validate chart set ID
  if (!chartSetId || typeof chartSetId !== "string") {
    throw new Error("Invalid chart set ID")
  }

  // Validate scores array
  if (!scoresArr || scoresArr.length === 0) {
    throw new Error("Scores array is required")
  }

  // Calculate total score from the scores array
  const totalScore = scoresArr.reduce(
    (sum, score) => sum + score.result,
    0,
  )

  // Calculate performance grade from metrics
  const metrics = calculateTradingMetrics(scoresArr, totalTime)
  const performanceGrade = getPerformanceGrade(metrics)

  try {
    // Create the score record directly with completed status
    await db.insert(scores).values({
      userId,
      chartSetId,
      totalCharts,
      status: "completed", // Set as completed directly
      completedAt: new Date().toISOString(),
      totalScore: totalScore.toString(),
      totalTime,
      completedCharts: scoresArr.length,
      performanceGrade,
      scores: scoresArr,
    })
  } catch (error) {
    console.error("Failed to save authenticated game:", error)
    throw error
  }
}

/**
 * Get user's scores (game sessions)
 */
export async function getUserScores(userId: string): Promise<Score[]> {
  // Validate user ID format
  if (!userId || typeof userId !== "string") {
    throw new Error("Invalid user ID")
  }

  const result = await db
    .select()
    .from(scores)
    .where(eq(scores.userId, userId))
    .orderBy(desc(scores.startedAt))

  return result.map((score) => ({
    id: score.id,
    userId: score.userId,
    chartSetId: score.chartSetId,
    startedAt: score.startedAt,
    completedAt: score.completedAt || undefined,
    totalTime: score.totalTime,
    status: score.status as "in_progress" | "completed" | "abandoned",
    totalCharts: score.totalCharts,
    completedCharts: score.completedCharts,
    totalScore: score.totalScore,
    performanceGrade: score.performanceGrade || undefined,
    scores: score.scores as ChartScore[],
  }))
}
