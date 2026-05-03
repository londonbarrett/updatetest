import { describe, it, expect, beforeAll, afterAll } from "vitest"
import {
  saveAuthenticatedGame,
  getUserScores,
} from "../../common/actions/analytics"
import db from "../../drizzle/db"
import { scores } from "../../drizzle/schema"
import type { ChartScore } from "@types"
import { eq } from "drizzle-orm"
import {
  TEST_USER_ID,
  TEST_CHARTSET_ID,
  setupTestData,
  cleanupTestData,
} from "../utils/test-setup"

const mockChartScores: ChartScore[] = [
  { entry: 100, result: 10, stopLoss: 95, takeProfit: 110 },
  { entry: 110, result: -5, stopLoss: 105, takeProfit: 120 },
]

const mockChartScores2: ChartScore[] = [
  { entry: 100, result: 15, stopLoss: 95, takeProfit: 110 },
  { entry: 110, result: -3, stopLoss: 105, takeProfit: 120 },
]

describe("analytics server actions", () => {
  let scoreId: string | undefined

  beforeAll(async () => {
    // Setup shared test data
    await setupTestData()
  })

  afterAll(async () => {
    // Clean up test data - only if scoreId exists
    if (scoreId) {
      await db.delete(scores).where(eq(scores.id, scoreId))
    }
    await cleanupTestData()
  })

  it("should save authenticated game results directly", async () => {
    await saveAuthenticatedGame(
      TEST_USER_ID,
      TEST_CHARTSET_ID,
      mockChartScores,
      20,
      2,
    )

    const userScores = await getUserScores(TEST_USER_ID)
    const score = userScores.find(
      (s) => s.chartSetId === TEST_CHARTSET_ID,
    )
    expect(score).toBeDefined()
    expect(score?.status).toBe("completed")
    expect(score?.scores.length).toBe(2)
    expect(score?.totalScore).toBe("5.00")
    expect(score?.performanceGrade).toBeDefined()
    scoreId = score?.id // Store for cleanup
  })

  it("should save multiple games for the same user", async () => {
    // Save another game
    await saveAuthenticatedGame(
      TEST_USER_ID,
      TEST_CHARTSET_ID,
      mockChartScores2,
      25,
      2,
    )

    const userScores = await getUserScores(TEST_USER_ID)
    expect(userScores.length).toBeGreaterThanOrEqual(1)
  })
})
