"use server"

import db from "drizzle/db"
import { chartsets, scores } from "drizzle/schema"
import { eq, and, sql } from "drizzle-orm"
import {
  Chart,
  ChartSet,
  ChartSetCategory,
  ChartSetDifficulty,
  GameType,
} from "@types"
import { revalidatePath } from "next/cache"
import { z } from "zod"

export type CreateChartsetData = {
  category: string
  charts: Chart[]
  collectionId: string
  difficulty: ChartSetDifficulty
  enabled: boolean
  intervals: string[]
  symbols: string[]
  title: string
  totalCharts: number
  type: string
}

export type UpdateChartsetData = CreateChartsetData & {
  id: string
}

export const createChartset = async (data: CreateChartsetData) => {
  try {
    const result = await db
      .insert(chartsets)
      .values({
        title: data.title,
        category: data.category,
        collectionId: data.collectionId,
        difficulty: data.difficulty,
        type: data.type,
        symbols: data.symbols,
        intervals: data.intervals,
        totalCharts: data.totalCharts,
        enabled: data.enabled,
        charts: data.charts,
      })
      .returning({ id: chartsets.id })

    revalidatePath("/admin/editor")
    revalidatePath("/games")

    return {
      success: true,
      data: result[0],
      message: "Chartset created successfully",
    }
  } catch (error) {
    console.error("Error creating chartset:", error)
    return {
      success: false,
      error: "Failed to create chartset",
    }
  }
}

export const updateChartset = async (data: UpdateChartsetData) => {
  console.log("ENABLED", data.enabled)
  try {
    const result = await db
      .update(chartsets)
      .set({
        title: data.title,
        category: data.category,
        collectionId: data.collectionId,
        difficulty: data.difficulty,
        type: data.type,
        symbols: data.symbols,
        intervals: data.intervals,
        totalCharts: data.totalCharts,
        enabled: data.enabled,
        charts: data.charts,
      })
      .where(eq(chartsets.id, data.id))
      .returning({ id: chartsets.id })

    revalidatePath("/admin/editor")
    revalidatePath("/games")

    return {
      success: true,
      data: result[0],
      message: "Chartset updated successfully",
    }
  } catch (error) {
    console.error("Error updating chartset:", error)
    return {
      success: false,
      error: "Failed to update chartset",
    }
  }
}

// Server-side validation schema
const serverFormSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.string().min(1, "Category is required"),
  collectionId: z.string().min(1, "Collection is required"),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"], {
    message: "Difficulty must be EASY, MEDIUM, or HARD",
  }),
  type: z.string().min(1, "Type is required"),
  enabled: z.boolean(),
  charts: z.array(z.any()).min(3, "At least 3 charts are required"),
})

// Form action that handles FormData directly
export const submitChartsetForm = async (
  prevState: any,
  formData: FormData,
) => {
  try {
    const id = formData.get("id") as string | null
    const charts = JSON.parse(
      (formData.get("charts") as string) || "[]",
    )

    // Calculate symbols, intervals, and totalCharts from charts data
    const symbols: string[] = Array.from(
      new Set(charts.map((chart: Chart) => chart.symbol)),
    )
    const intervals: string[] = Array.from(
      new Set(charts.map((chart: Chart) => chart.interval)),
    )
    const totalCharts = charts.length

    const rawData = {
      title: formData.get("title") as string,
      category: formData.get("category") as string,
      collectionId: formData.get("collectionId") as string,
      difficulty: (formData.get("difficulty") as string) || "EASY",
      type: formData.get("type") as string,
      enabled: formData.get("enabled") === "on",
      charts,
    }

    // Validate the form data
    const validation = serverFormSchema.safeParse(rawData)

    if (!validation.success) {
      return {
        success: false,
        error: validation.error.issues.map((e) => e.message).join(", "),
        fieldErrors: validation.error.flatten().fieldErrors,
      }
    }

    const chartsetData: CreateChartsetData = {
      ...validation.data,
      symbols,
      intervals,
      totalCharts,
    }

    if (id) {
      return await updateChartset({ ...chartsetData, id })
    } else {
      return await createChartset(chartsetData)
    }
  } catch (error) {
    console.error("Error in submitChartsetForm:", error)
    return {
      success: false,
      error: "An unexpected error occurred",
    }
  }
}

export const getChartsetById = async (
  id: string,
): Promise<ChartSet | null> => {
  const data = await db
    .select()
    .from(chartsets)
    .where(eq(chartsets.id, id))

  if (!data[0]) return null

  const chartset = data[0]
  return {
    category: chartset.category as ChartSetCategory,
    charts: chartset.charts as Chart[],
    collectionId: chartset.collectionId,
    completedAt: "",
    createdAt: chartset.createdAt,
    difficulty: chartset.difficulty,
    enabled: chartset.enabled,
    id: chartset.id,
    intervals: chartset.intervals,
    symbols: chartset.symbols,
    title: chartset.title,
    totalCharts: chartset.totalCharts,
    type: chartset.type as GameType,
  }
}

export const getUserChartSets = async (
  collectionId: string,
  userId?: string,
) => {
  if (userId) {
    // User is authenticated - include their scores
    const latestScoresSubquery = db
      .select({
        chartSetId: scores.chartSetId,
        scoreId: scores.id,
        totalScore: scores.totalScore,
        performanceGrade: scores.performanceGrade,
        totalTime: scores.totalTime,
        completedAt: scores.completedAt,
        scores: scores.scores, // Include raw scores for client-side analytics
        rowNumber:
          sql<number>`ROW_NUMBER() OVER (PARTITION BY ${scores.chartSetId} ORDER BY ${scores.completedAt} DESC)`.as(
            "row_number",
          ),
      })
      .from(scores)
      .where(
        and(eq(scores.status, "completed"), eq(scores.userId, userId)),
      )
      .as("latest_scores")

    // Main query with scores for authenticated user
    const result = await db
      .select({
        // Chartset fields
        difficulty: chartsets.difficulty,
        id: chartsets.id,
        title: chartsets.title,
        totalCharts: chartsets.totalCharts,
        type: chartsets.type,
        symbols: chartsets.symbols,
        intervals: chartsets.intervals,
        category: chartsets.category,
        enabled: chartsets.enabled,
        createdAt: chartsets.createdAt,

        // Score fields (latest score for each chartset)
        totalScore: latestScoresSubquery.totalScore,
        performanceGrade: latestScoresSubquery.performanceGrade,
        totalTime: latestScoresSubquery.totalTime,
        completedAt: latestScoresSubquery.completedAt,
        scores: latestScoresSubquery.scores, // Raw scores for client-side analytics
      })
      .from(chartsets)
      .leftJoin(
        latestScoresSubquery,
        and(
          eq(chartsets.id, latestScoresSubquery.chartSetId),
          eq(latestScoresSubquery.rowNumber, 1),
        ),
      )
      .where(
        and(
          eq(chartsets.enabled, true),
          eq(chartsets.collectionId, collectionId),
        ),
      )
      .orderBy(chartsets.title)

    // Transform string values to numbers and cast scores
    return result.map((row) => ({
      ...row,
      totalScore: row.totalScore
        ? parseFloat(row.totalScore)
        : undefined,
      totalTime: row.totalTime || undefined,
      scores: row.scores as any, // Cast to ChartScore[] for client-side analytics
    }))
  } else {
    // Public user - show only games without any scores
    const result = await db
      .select({
        // Chartset fields only
        difficulty: chartsets.difficulty,
        id: chartsets.id,
        title: chartsets.title,
        totalCharts: chartsets.totalCharts,
        type: chartsets.type,
        symbols: chartsets.symbols,
        intervals: chartsets.intervals,
        category: chartsets.category,
        enabled: chartsets.enabled,
        createdAt: chartsets.createdAt,
      })
      .from(chartsets)
      .where(eq(chartsets.enabled, true))
      .orderBy(chartsets.title)

    // Return with empty score fields for public users
    return result.map((row) => ({
      ...row,
      totalScore: undefined,
      totalTime: undefined,
      completedAt: undefined,
      performanceGrade: undefined,
    }))
  }
}
