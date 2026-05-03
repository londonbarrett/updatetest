import { relations } from "drizzle-orm/relations";
import { users, accounts, sessions, collections, chartsets, scores, scoreAnalytics } from "./schema";

export const accountsRelations = relations(accounts, ({one}) => ({
	user: one(users, {
		fields: [accounts.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	accounts: many(accounts),
	sessions: many(sessions),
	scores: many(scores),
}));

export const sessionsRelations = relations(sessions, ({one}) => ({
	user: one(users, {
		fields: [sessions.userId],
		references: [users.id]
	}),
}));

export const chartsetsRelations = relations(chartsets, ({one, many}) => ({
	collection: one(collections, {
		fields: [chartsets.collectionId],
		references: [collections.id]
	}),
	scores: many(scores),
}));

export const collectionsRelations = relations(collections, ({many}) => ({
	chartsets: many(chartsets),
}));

export const scoresRelations = relations(scores, ({one, many}) => ({
	user: one(users, {
		fields: [scores.userId],
		references: [users.id]
	}),
	chartset: one(chartsets, {
		fields: [scores.chartSetId],
		references: [chartsets.id]
	}),
	scoreAnalytics: many(scoreAnalytics),
}));

export const scoreAnalyticsRelations = relations(scoreAnalytics, ({one}) => ({
	score: one(scores, {
		fields: [scoreAnalytics.scoreId],
		references: [scores.id]
	}),
}));