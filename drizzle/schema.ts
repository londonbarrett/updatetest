import {
  bigint,
  boolean,
  foreignKey,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core"

export const difficultyEnum = pgEnum("difficulty", [
  "EASY",
  "MEDIUM",
  "HARD",
])

export const accounts = pgTable(
  "accounts",
  {
    type: varchar({ length: 255 }).notNull(),
    provider: varchar({ length: 255 }).notNull(),
    providerAccountId: varchar({ length: 255 }).notNull(),
    refreshToken: text("refresh_token"),
    accessToken: text("access_token"),
    expiresAt: bigint("expires_at", { mode: "number" }),
    idToken: text("id_token"),
    scope: text(),
    sessionState: text("session_state"),
    tokenType: text("token_type"),
    id: uuid().defaultRandom().primaryKey().notNull(),
    userId: uuid().notNull(),
  },
  (table) => [
    primaryKey(table.provider, table.providerAccountId),
    index("fki_accounts_users_fkey").using(
      "btree",
      table.userId.asc().nullsLast().op("uuid_ops"),
    ),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "accounts_users_fkey",
    }),
  ],
)

export const sessions = pgTable(
  "sessions",
  {
    expires: timestamp({
      withTimezone: true,
      mode: "string",
    }).notNull(),
    sessionToken: varchar({ length: 255 }).notNull(),
    id: uuid().defaultRandom().primaryKey().notNull(),
    userId: uuid().notNull(),
  },
  (table) => [
    index("fki_sessions_users_fkey").using(
      "btree",
      table.userId.asc().nullsLast().op("uuid_ops"),
    ),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "sessions_users_fkey",
    }),
  ],
)

export const collections = pgTable("collections", {
  id: uuid().defaultRandom().primaryKey().notNull(),
  title: text().notNull(),
  tier: text().notNull(),
})

export const users = pgTable("users", {
  name: varchar({ length: 255 }),
  email: varchar({ length: 255 }),
  emailVerified: timestamp({ withTimezone: true, mode: "string" }),
  image: text(),
  id: uuid().defaultRandom().primaryKey().notNull(),
})

export const chartsets = pgTable(
  "chartsets",
  {
    id: uuid().defaultRandom().primaryKey().notNull(),
    difficulty: difficultyEnum("difficulty").default("EASY").notNull(),
    type: text(),
    charts: jsonb().notNull(),
    title: text().notNull(),
    totalCharts: integer().notNull(),
    enabled: boolean().default(true).notNull(),
    collectionId: uuid().notNull(),
    symbols: text().array().notNull(),
    intervals: text().array().notNull(),
    category: text().notNull(),
    createdAt: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("fki_collections_fkey").using(
      "btree",
      table.collectionId.asc().nullsLast().op("uuid_ops"),
    ),
    foreignKey({
      columns: [table.collectionId],
      foreignColumns: [collections.id],
      name: "gamesets_collections_fkey",
    }),
  ],
)

export const scores = pgTable(
  "scores",
  {
    id: uuid().defaultRandom().primaryKey().notNull(),
    userId: uuid().notNull(),
    chartSetId: uuid().notNull(),
    startedAt: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
    completedAt: timestamp({ withTimezone: true, mode: "string" }),
    totalTime: integer().default(0).notNull(),
    status: varchar({ length: 50 }).default("in_progress").notNull(),
    totalCharts: integer().notNull(),
    completedCharts: integer().default(0).notNull(),
    totalScore: numeric({ precision: 10, scale: 2 })
      .default("0")
      .notNull(),
    performanceGrade: varchar({ length: 10 }),
    scores: jsonb().notNull(),
  },
  (table) => [
    index("fki_scores_chartsets_fkey").using(
      "btree",
      table.chartSetId.asc().nullsLast().op("uuid_ops"),
    ),
    index("fki_scores_users_fkey").using(
      "btree",
      table.userId.asc().nullsLast().op("uuid_ops"),
    ),
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "scores_users_fkey",
    }),
    foreignKey({
      columns: [table.chartSetId],
      foreignColumns: [chartsets.id],
      name: "scores_chartsets_fkey",
    }),
  ],
)

export const scoreAnalytics = pgTable(
  "score_analytics",
  {
    id: uuid().defaultRandom().primaryKey().notNull(),
    scoreId: uuid().notNull(),
    totalTrades: integer().notNull(),
    winRate: numeric({ precision: 5, scale: 4 }).notNull(),
    averageScore: numeric({ precision: 10, scale: 2 }).notNull(),
    riskRewardRatio: numeric({ precision: 5, scale: 2 }).notNull(),
    maxDrawdown: numeric({ precision: 10, scale: 2 }).notNull(),
    profitFactor: numeric({ precision: 5, scale: 2 }).notNull(),
    sharpeRatio: numeric({ precision: 5, scale: 2 }).notNull(),
    bestTrade: numeric({ precision: 10, scale: 2 }).notNull(),
    worstTrade: numeric({ precision: 10, scale: 2 }).notNull(),
    consecutiveWins: integer().notNull(),
    consecutiveLosses: integer().notNull(),
    averageTimePerTrade: numeric({ precision: 8, scale: 2 }).notNull(),
    expectancy: numeric({ precision: 10, scale: 2 }).notNull(),
    kellyCriterion: numeric({ precision: 5, scale: 4 }).notNull(),
    calmarRatio: numeric({ precision: 5, scale: 2 }).notNull(),
    consistencyScore: integer().notNull(),
    consistencyLevel: varchar({ length: 20 }).notNull(),
    volatility: numeric({ precision: 5, scale: 4 }).notNull(),
    predictability: numeric({ precision: 5, scale: 4 }).notNull(),
    longestWinStreak: integer().notNull(),
    longestLossStreak: integer().notNull(),
    averageStreakLength: numeric({ precision: 5, scale: 2 }).notNull(),
    streakConsistency: numeric({ precision: 5, scale: 4 }).notNull(),
    createdAt: timestamp({ withTimezone: true, mode: "string" })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("fki_score_analytics_scores_fkey").using(
      "btree",
      table.scoreId.asc().nullsLast().op("uuid_ops"),
    ),
    foreignKey({
      columns: [table.scoreId],
      foreignColumns: [scores.id],
      name: "score_analytics_scores_fkey",
    }),
  ],
)

export const verificationToken = pgTable(
  "verification_token",
  {
    identifier: text().notNull(),
    expires: timestamp({
      withTimezone: true,
      mode: "string",
    }).notNull(),
    token: text().notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.identifier, table.token],
      name: "verification_token_pkey",
    }),
  ],
)
