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

export type AdvancedSlideProps = {
  metrics: TradingMetrics
}

export const AdvancedSlide = memo(({ metrics }: AdvancedSlideProps) => {
  const formatCurrency = useAppSelector(getCurrencyFormatter)
  return (
    <MetricsSection
      title="Advanced Analytics"
      description="Sophisticated trading metrics"
    >
      <MetricsGrid>
        <AnalyticsCard
          title="Expectancy"
          value={formatCurrency(metrics.expectancy, "currency")}
          subtitle="Expected value per trade"
          description="Expected profit or loss per trade on average"
          formula="(Win rate × Average win) - (Loss rate × Average loss)"
          interpretation="Positive expectancy indicates profitable strategy"
          goodValue="> $0"
          badValue="< $0"
        />
        <AnalyticsCard
          title="Kelly %"
          value={formatPercentage(Math.max(0, metrics.kellyCriterion))}
          subtitle="Optimal position size"
          description="Optimal percentage of capital to risk per trade"
          formula="(Win rate × Reward ratio - Loss rate) / Reward ratio"
          interpretation="Optimal position sizing for maximum growth"
          goodValue="5-25%"
          badValue="> 50%"
        />
        <AnalyticsCard
          title="Calmar Ratio"
          value={formatRatio(metrics.calmarRatio)}
          subtitle="Return vs max drawdown"
          description="Annual return divided by maximum drawdown"
          formula="Annual return / Maximum drawdown"
          interpretation="Higher ratios indicate better risk-adjusted returns"
          goodValue="> 1.0"
          badValue="< 0.5"
        />
        <AnalyticsCard
          title="Avg Time"
          value={formatTime(metrics.averageTimePerTrade)}
          subtitle="Per trade"
          description="Average time spent per trade"
          interpretation="Shows your trading speed and decision-making"
          goodValue="< 2:00"
          badValue="> 5:00"
        />
      </MetricsGrid>
    </MetricsSection>
  )
})

AdvancedSlide.displayName = "AdvancedSlide"
