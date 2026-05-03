// Extend the default session type
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string
    } & DefaultSession["user"]
  }
}

/**
 * GAME TYPES
 */

export type Candle = {
  close: number
  high: number
  low: number
  open: number
  time: string
  EMA_200: number
  RSI: number
  RSI_MA: number
  MACD: number
  MACD_SIGNAL: number
  Volume: number // Volume
}

export type ChartConfig = {
  height: number
  maxValue: number
  minValue: number
  seqDelay: number
  valueAxisWidth: number
}

export type Chart = {
  breakpoint: number
  count: number
  data: Array<Candle>
  date: string
  hour: string
  interval: string
  minute: string
  query: string
  symbol: string
}

export type Collection = {
  id: string
  title: string
  tier: string
}

export type Dimensions = {
  height: number
  width: number
}

export type GameAction = "START" | "REVEAL"

export type GameStatus =
  | "FINISHED"
  | "INPUT"
  | "REVEAL"
  | "START"
  | "STEADY"

export type GameType = "PATTERNS" | "TARGETS" | "UP_AND_DOWN"

export type MouseCoords = {
  candle?: Candle
  chartId?: string
  index: number
  x: number
  y: number
}

export type Pin = { id: number; value: number }

export type Operation = "BUY" | "SELL"

export type TargetType = "SL" | "TP"

export type TargetValues = {
  SL: number
  TP: number
  open: number
  y: number
}

/**
 * DATABASE TYPES
 */

/**
 * User types
 */

export type verification_token = {
  identifier: string
  expires: Date
  token: string
}

export type Account = {
  id: string
  userId: string
  type: string
  provider: string
  providerAccountId: string
  refresh_token?: string
  access_token?: string
  expires_at?: number
  id_token?: string
  scope?: string
  session_state?: string
  token_type?: string
}

export type Session = {
  id: string
  userId: string
  expires: Date
  sessionToken: string
}

export type User = {
  id: string
  name: string
  email: string
  emailVerified: Date
  image: string
}

/**
 * Game types
 */

export type ChartScore = {
  entry: number
  result: number
  stopLoss: number
  takeProfit: number
}

export type ChartSetScore = {
  chartSetId: string
  chartIndex: number
  createdAt: Date
  id: string
  total: number
  results: Array<ChartScore>
  userId: string
}

export type ChartSetCategory =
  | "INDICES"
  | "STOCKS"
  | "FOREX"
  | "CRYPTO"
  | "COMMODITIES"
  | "OTHER"
  | "MIXED"

export type ChartSetDifficulty = "EASY" | "MEDIUM" | "HARD"

export type ChartSetInfo = {
  category: ChartSetCategory
  collectionId: string
  completedAt: string
  createdAt: string
  difficulty: ChartSetDifficulty
  enabled: boolean
  id?: string
  intervals: string[]
  symbols: string[]
  title: string
  totalCharts: number
  type: GameType
  // Score summary fields (raw data, analytics calculated on client)
  totalTime?: number
  totalScore?: number
  score?: number
  performanceGrade?: string
  scores?: ChartScore[] // Raw score data for calculating analytics on client
}

export type ChartSet = ChartSetInfo & {
  charts: Array<Chart>
}

/**
 * ANALYTICS TYPES
 */

export type TradingMetrics = {
  // Basic metrics
  totalScore: number
  totalTrades: number
  winRate: number
  averageScore: number

  // Risk metrics
  riskRewardRatio: number
  maxDrawdown: number
  profitFactor: number
  sharpeRatio: number

  // Performance metrics
  bestTrade: number
  worstTrade: number
  consecutiveWins: number
  consecutiveLosses: number

  // Time metrics
  averageTimePerTrade: number
  totalTime: number

  // Advanced metrics
  expectancy: number
  kellyCriterion: number
  calmarRatio: number
}

export type TradeAnalysis = {
  isWin: boolean
  isLoss: boolean
  isBreakEven: boolean
  profitLoss: number
  riskAmount: number
  rewardAmount: number
  riskRewardRatio: number
}

export type TradingPattern = {
  type:
    | "winning_streak"
    | "losing_streak"
    | "alternating"
    | "consistent"
    | "volatile"
  description: string
  confidence: number
  trades: number[]
  metrics: {
    winRate: number
    averageProfit: number
    averageLoss: number
    consistency: number
  }
}

export type TimeBasedAnalysis = {
  earlyPerformance: { winRate: number; averageScore: number }
  midPerformance: { winRate: number; averageScore: number }
  latePerformance: { winRate: number; averageScore: number }
  performanceTrend: "improving" | "declining" | "stable" | "volatile"
  fatigueFactor: number
}

export type ConsistencyMetrics = {
  score: number // 0-100
  level: "excellent" | "good" | "fair" | "poor"
  volatility: number
  predictability: number
  streakAnalysis: {
    longestWinStreak: number
    longestLossStreak: number
    averageStreakLength: number
    streakConsistency: number
  }
}

export type TradingInsights = {
  patterns: TradingPattern[]
  timeAnalysis: TimeBasedAnalysis
  consistency: ConsistencyMetrics
  recommendations: string[]
  strengths: string[]
  weaknesses: string[]
  improvementAreas: string[]
}

/**
 * DATABASE ANALYTICS TYPES
 */

export type Score = {
  id: string
  userId: string
  chartSetId: string
  startedAt: string
  completedAt?: string
  totalTime: number
  status: "in_progress" | "completed" | "abandoned"
  totalCharts: number
  completedCharts: number
  totalScore: string
  performanceGrade?: string
  scores: ChartScore[]
}

export type ChartScoreRecord = {
  id: string
  scoreId: string
  chartIndex: number
  entry: string
  stopLoss: string
  takeProfit: string
  result: string
  timeSpent: number
  createdAt: string
}

export type TradingMetricsRecord = {
  id: string
  scoreId: string
  totalTrades: number
  winRate: string
  averageScore: string
  riskRewardRatio: string
  maxDrawdown: string
  profitFactor: string
  sharpeRatio: string
  bestTrade: string
  worstTrade: string
  consecutiveWins: number
  consecutiveLosses: number
  averageTimePerTrade: string
  expectancy: string
  kellyCriterion: string
  calmarRatio: string
  createdAt: string
}

export type ScoreAnalyticsRecord = {
  id: string
  scoreId: string
  totalTrades: number
  winRate: string
  averageScore: string
  riskRewardRatio: string
  maxDrawdown: string
  profitFactor: string
  sharpeRatio: string
  bestTrade: string
  worstTrade: string
  consecutiveWins: number
  consecutiveLosses: number
  averageTimePerTrade: string
  expectancy: string
  kellyCriterion: string
  calmarRatio: string
  consistencyScore: number
  consistencyLevel: "excellent" | "good" | "fair" | "poor"
  volatility: string
  predictability: string
  longestWinStreak: number
  longestLossStreak: number
  averageStreakLength: string
  streakConsistency: string
  createdAt: string
}
