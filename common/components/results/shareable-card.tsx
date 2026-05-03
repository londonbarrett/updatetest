import LogoSmall from "@common/components/icons/logo-small"
import { DifficultyBadge } from "@components/difficulty-badge"
import { ChartSetDifficulty, TradingMetrics } from "@types"
import { formatPercentage, formatTime } from "@util/analytics"
import clsx from "clsx"
import { memo } from "react"

export type ShareableCardProps = {
  metrics: TradingMetrics
  gameTitle: string
  difficulty: ChartSetDifficulty
  performanceGrade: string
  formatCurrency: (value: number, style?: "currency" | "decimal") => string
}

const ShareableCard = memo(
  ({
    metrics,
    gameTitle,
    difficulty,
    performanceGrade,
    formatCurrency,
  }: ShareableCardProps) => {
    return (
      <div
        data-shareable
        className={clsx(
          "w-[1200px] h-[630px]",
          "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
          "flex flex-col items-center justify-center",
          "p-16 relative overflow-hidden",
        )}
        style={{
          fontFamily: "Play, sans-serif",
          backgroundColor: "#0f172a", // Fallback background color
        }}
      >
        {/* Background decoration */}
        <div
          className={clsx(
            "absolute inset-0 opacity-10",
            "bg-[radial-gradient(circle_at_50%_50%,_var(--tw-gradient-stops))]",
            "from-yellow-400 via-transparent to-transparent",
          )}
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(250, 204, 21, 0.1) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div className="absolute top-12 left-16">
          <LogoSmall size={60} />
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-4xl">
          {/* Title and difficulty */}
          <div className="text-center space-y-4">
            <h1
              className="text-6xl font-bold text-white"
              style={{ color: "#ffffff" }}
            >
              {gameTitle}
            </h1>
            <div className="flex items-center justify-center gap-4">
              <DifficultyBadge value={difficulty} variant="outline" />
            </div>
          </div>

          {/* Performance grade */}
          <div
            className={clsx(
              "bg-gradient-to-r from-yellow-400/20 to-yellow-500/20",
              "border-2 border-yellow-400",
              "rounded-2xl px-12 py-6",
            )}
            style={{
              background: "linear-gradient(to right, rgba(250, 204, 21, 0.2), rgba(234, 179, 8, 0.2))",
              border: "2px solid #facc15",
              borderRadius: "16px",
            }}
          >
            <div className="text-center">
              <p
                className="text-2xl text-yellow-400 font-semibold mb-2"
                style={{ color: "#facc15" }}
              >
                Performance Grade
              </p>
              <p
                className="text-7xl font-bold text-white"
                style={{ color: "#ffffff" }}
              >
                {performanceGrade}
              </p>
            </div>
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-4 gap-8 w-full">
            <div
              className={clsx(
                "bg-slate-800/50 backdrop-blur",
                "border border-slate-700",
                "rounded-xl p-6 text-center",
              )}
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            >
              <p
                className="text-slate-400 text-xl mb-2"
                style={{ color: "#94a3b8" }}
              >
                Score
              </p>
              <p
                className="text-white text-4xl font-bold"
                style={{ color: "#ffffff" }}
              >
                {formatCurrency(metrics.totalScore, "currency")}
              </p>
            </div>

            <div
              className={clsx(
                "bg-slate-800/50 backdrop-blur",
                "border border-slate-700",
                "rounded-xl p-6 text-center",
              )}
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            >
              <p
                className="text-slate-400 text-xl mb-2"
                style={{ color: "#94a3b8" }}
              >
                Win Rate
              </p>
              <p
                className="text-white text-4xl font-bold"
                style={{ color: "#ffffff" }}
              >
                {formatPercentage(metrics.winRate)}
              </p>
            </div>

            <div
              className={clsx(
                "bg-slate-800/50 backdrop-blur",
                "border border-slate-700",
                "rounded-xl p-6 text-center",
              )}
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            >
              <p
                className="text-slate-400 text-xl mb-2"
                style={{ color: "#94a3b8" }}
              >
                Trades
              </p>
              <p
                className="text-white text-4xl font-bold"
                style={{ color: "#ffffff" }}
              >
                {metrics.totalTrades}
              </p>
            </div>

            <div
              className={clsx(
                "bg-slate-800/50 backdrop-blur",
                "border border-slate-700",
                "rounded-xl p-6 text-center",
              )}
              style={{
                background: "rgba(30, 41, 59, 0.5)",
                border: "1px solid #334155",
                borderRadius: "12px",
              }}
            >
              <p
                className="text-slate-400 text-xl mb-2"
                style={{ color: "#94a3b8" }}
              >
                Time
              </p>
              <p
                className="text-white text-4xl font-bold"
                style={{ color: "#ffffff" }}
              >
                {formatTime(metrics.totalTime)}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-4">
            <p
              className="text-slate-400 text-2xl"
              style={{ color: "#94a3b8" }}
            >
              gamesoftrades.com
            </p>
          </div>
        </div>
      </div>
    )
  },
)

ShareableCard.displayName = "common.components.results.shareable-card"

export default ShareableCard

