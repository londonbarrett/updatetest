CREATE TYPE "public"."difficulty" AS ENUM('EASY', 'MEDIUM', 'HARD');--> statement-breakpoint
CREATE TABLE "accounts" (
	"type" varchar(255) NOT NULL,
	"provider" varchar(255) NOT NULL,
	"providerAccountId" varchar(255) NOT NULL,
	"refresh_token" text,
	"access_token" text,
	"expires_at" bigint,
	"id_token" text,
	"scope" text,
	"session_state" text,
	"token_type" text,
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"userId" uuid NOT NULL,
	CONSTRAINT "accounts_provider_providerAccountId_pk" PRIMARY KEY("provider","providerAccountId")
);
--> statement-breakpoint
CREATE TABLE "chartsets" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"difficulty" "difficulty" DEFAULT 'EASY' NOT NULL,
	"type" text,
	"charts" jsonb NOT NULL,
	"title" text NOT NULL,
	"totalCharts" integer NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"collectionId" uuid NOT NULL,
	"symbols" text[] NOT NULL,
	"intervals" text[] NOT NULL,
	"category" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "collections" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"tier" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "score_analytics" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"scoreId" uuid NOT NULL,
	"totalTrades" integer NOT NULL,
	"winRate" numeric(5, 4) NOT NULL,
	"averageScore" numeric(10, 2) NOT NULL,
	"riskRewardRatio" numeric(5, 2) NOT NULL,
	"maxDrawdown" numeric(10, 2) NOT NULL,
	"profitFactor" numeric(5, 2) NOT NULL,
	"sharpeRatio" numeric(5, 2) NOT NULL,
	"bestTrade" numeric(10, 2) NOT NULL,
	"worstTrade" numeric(10, 2) NOT NULL,
	"consecutiveWins" integer NOT NULL,
	"consecutiveLosses" integer NOT NULL,
	"averageTimePerTrade" numeric(8, 2) NOT NULL,
	"expectancy" numeric(10, 2) NOT NULL,
	"kellyCriterion" numeric(5, 4) NOT NULL,
	"calmarRatio" numeric(5, 2) NOT NULL,
	"consistencyScore" integer NOT NULL,
	"consistencyLevel" varchar(20) NOT NULL,
	"volatility" numeric(5, 4) NOT NULL,
	"predictability" numeric(5, 4) NOT NULL,
	"longestWinStreak" integer NOT NULL,
	"longestLossStreak" integer NOT NULL,
	"averageStreakLength" numeric(5, 2) NOT NULL,
	"streakConsistency" numeric(5, 4) NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "scores" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"userId" uuid NOT NULL,
	"chartSetId" uuid NOT NULL,
	"startedAt" timestamp with time zone DEFAULT now() NOT NULL,
	"completedAt" timestamp with time zone,
	"totalTime" integer DEFAULT 0 NOT NULL,
	"status" varchar(50) DEFAULT 'in_progress' NOT NULL,
	"totalCharts" integer NOT NULL,
	"completedCharts" integer DEFAULT 0 NOT NULL,
	"totalScore" numeric(10, 2) DEFAULT '0' NOT NULL,
	"performanceGrade" varchar(10),
	"scores" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"expires" timestamp with time zone NOT NULL,
	"sessionToken" varchar(255) NOT NULL,
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"userId" uuid NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"name" varchar(255),
	"email" varchar(255),
	"emailVerified" timestamp with time zone,
	"image" text,
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "verification_token" (
	"identifier" text NOT NULL,
	"expires" timestamp with time zone NOT NULL,
	"token" text NOT NULL,
	CONSTRAINT "verification_token_pkey" PRIMARY KEY("identifier","token")
);
--> statement-breakpoint
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_users_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chartsets" ADD CONSTRAINT "gamesets_collections_fkey" FOREIGN KEY ("collectionId") REFERENCES "public"."collections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "score_analytics" ADD CONSTRAINT "score_analytics_scores_fkey" FOREIGN KEY ("scoreId") REFERENCES "public"."scores"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scores" ADD CONSTRAINT "scores_users_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scores" ADD CONSTRAINT "scores_chartsets_fkey" FOREIGN KEY ("chartSetId") REFERENCES "public"."chartsets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_users_fkey" FOREIGN KEY ("userId") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "fki_accounts_users_fkey" ON "accounts" USING btree ("userId" uuid_ops);--> statement-breakpoint
CREATE INDEX "fki_collections_fkey" ON "chartsets" USING btree ("collectionId" uuid_ops);--> statement-breakpoint
CREATE INDEX "fki_score_analytics_scores_fkey" ON "score_analytics" USING btree ("scoreId" uuid_ops);--> statement-breakpoint
CREATE INDEX "fki_scores_chartsets_fkey" ON "scores" USING btree ("chartSetId" uuid_ops);--> statement-breakpoint
CREATE INDEX "fki_scores_users_fkey" ON "scores" USING btree ("userId" uuid_ops);--> statement-breakpoint
CREATE INDEX "fki_sessions_users_fkey" ON "sessions" USING btree ("userId" uuid_ops);