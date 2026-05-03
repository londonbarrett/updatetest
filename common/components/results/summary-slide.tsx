import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { TradingMetrics } from "@types"
import {
  formatPercentage,
  formatRatio,
  formatTime,
} from "@util/analytics"
import { memo } from "react"
import { AnalyticsCard } from "./analytics-card"
import { MetricsGrid } from "./metrics-grid"
import { MetricsSection } from "./metrics-section"

export type SummarySlideProps = {
  metrics: TradingMetrics
}

export const SummarySlide = memo(({ metrics }: SummarySlideProps) => {
  const formatCurrency = useAppSelector(getCurrencyFormatter)
  return (
    <MetricsSection
      title="Summary"
      description="Quick overview of your performance"
    >
      <MetricsGrid>
        <AnalyticsCard
          title="Total Score"
          value={formatCurrency(metrics.totalScore, "currency")}
          variant="highlight"
        />
        <AnalyticsCard
          title="Total Time"
          value={formatTime(metrics.totalTime)}
          variant="highlight"
        />
        <AnalyticsCard
          badValue="< 40%"
          formula="(Winning trades / Total trades) × 100"
          goodValue="> 60%"
          interpretation="Higher win rates generally indicate better trading consistency"
          title="Win Rate"
          value={formatPercentage(metrics.winRate)}
          variant={metrics.winRate > 0.6 ? "success" : "danger"}
        />
        <AnalyticsCard
          badValue="< 1.0"
          formula="Average reward / Average risk"
          interpretation="Higher ratios indicate better risk-reward balance"
          goodValue="> 1.5"
          title="Risk/Reward"
          value={formatRatio(metrics.riskRewardRatio)}
          variant={metrics.riskRewardRatio > 1 ? "success" : "danger"}
        />
      </MetricsGrid>
    </MetricsSection>
  )
})

SummarySlide.displayName = "SummarySlide"
