import { ChartScore } from "@types"

export type GuestGameData = {
  gameId: string
  score: number
  performanceGrade: string
  totalTime: number
  totalCharts: number
  completedAt: string
  scores: ChartScore[] // Full raw score data for client-side analytics calculation
  metrics: {
    totalScore: number
    averageScore: number
    winRate: number
    riskRewardRatio: number
    maxDrawdown: number
    profitFactor: number
    sharpeRatio: number
    bestTrade: number
    worstTrade: number
    consecutiveWins: number
    consecutiveLosses: number
  }
}

const GUEST_GAMES_KEY = "guestGames"

export const getGuestGames = (): GuestGameData[] => {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(GUEST_GAMES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.warn("Failed to load guest games from localStorage:", error)
    return []
  }
}

export const saveGuestGame = (gameData: GuestGameData): void => {
  if (typeof window === "undefined") return

  try {
    const existingGames = getGuestGames()
    const existingIndex = existingGames.findIndex(
      (game) => game.gameId === gameData.gameId,
    )

    if (existingIndex >= 0) {
      // Update existing game
      existingGames[existingIndex] = gameData
    } else {
      // Add new game
      existingGames.push(gameData)
    }

    localStorage.setItem(GUEST_GAMES_KEY, JSON.stringify(existingGames))
  } catch (error) {
    console.error("Failed to save guest game to localStorage:", error)
  }
}

export const getGuestGame = (gameId: string): GuestGameData | null => {
  const games = getGuestGames()
  return games.find((game) => game.gameId === gameId) || null
}

export const deleteGuestGame = (gameId: string): void => {
  if (typeof window === "undefined") return

  try {
    const existingGames = getGuestGames()
    const filteredGames = existingGames.filter(
      (game) => game.gameId !== gameId,
    )
    localStorage.setItem(GUEST_GAMES_KEY, JSON.stringify(filteredGames))
  } catch (error) {
    console.error(
      "Failed to delete guest game from localStorage:",
      error,
    )
  }
}
