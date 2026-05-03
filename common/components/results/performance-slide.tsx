import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { TradingMetrics } from "@types"
import { formatPercentage } from "@util/analytics"
import { memo } from "react"
import { AnalyticsCard } from "./analytics-card"
import { MetricsGrid } from "./metrics-grid"
import { MetricsSection } from "./metrics-section"

export type PerformanceSlideProps = {
  metrics: TradingMetrics
}

export const PerformanceSlide = memo(
  ({ metrics }: PerformanceSlideProps) => {
    const formatCurrency = useAppSelector(getCurrencyFormatter)
    return (
      <MetricsSection
        title="Performance Metrics"
        description="Core performance indicators"
      >
        <MetricsGrid>
          <AnalyticsCard
            badValue="< $0"
            formula="Sum of all trade results"
            goodValue="> $0"
            interpretation="Positive values indicate profitable trading, negative values indicate losses"
            subtitle="Cumulative profit/loss"
            title="Total Score"
            value={formatCurrency(metrics.totalScore, "currency")}
            variant={metrics.totalScore > 0 ? "highlight" : "danger"}
          />
          <AnalyticsCard
            badValue="< 40%"
            formula="(Winning trades / Total trades) × 100"
            interpretation="Higher win rates generally indicate better trading consistency"
            goodValue="> 60%"
            subtitle={`${Math.round(metrics.winRate * metrics.totalTrades)} of ${metrics.totalTrades} trades`}
            title="Win Rate"
            value={formatPercentage(metrics.winRate)}
            variant={metrics.winRate > 0.6 ? "success" : "danger"}
          />
          <AnalyticsCard
            title="Avg Score"
            value={formatCurrency(metrics.averageScore, "currency")}
            subtitle="Average per trade"
            formula="Total score / Number of trades"
            interpretation="Average expected outcome per trade"
            goodValue="> $0"
            badValue="< $0"
            variant={metrics.averageScore > 0 ? "success" : "danger"}
          />
          <AnalyticsCard
            title="Total Trades"
            value={metrics.totalTrades}
            subtitle="Number of completed trades"
            description="Total number of trades executed in this session"
            formula="Total number of trades executed in this session"
            interpretation="More trades provide more reliable statistical data"
            goodValue="> 10"
            badValue="< 5"
          />
        </MetricsGrid>
      </MetricsSection>
    )
  },
)

PerformanceSlide.displayName = "PerformanceSlide"
