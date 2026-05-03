import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { TradingMetrics } from "@types"
import { formatRatio } from "@util/analytics"
import { memo } from "react"
import { AnalyticsCard } from "./analytics-card"
import { MetricsGrid } from "./metrics-grid"
import { MetricsSection } from "./metrics-section"

export type RiskSlideProps = {
  metrics: TradingMetrics
}

export const RiskSlide = memo(({ metrics }: RiskSlideProps) => {
  const formatCurrency = useAppSelector(getCurrencyFormatter)
  return (
    <MetricsSection
      title="Risk Management"
      description="Risk assessment and efficiency metrics"
    >
      <MetricsGrid>
        <AnalyticsCard
          title="Profit Factor"
          value={formatRatio(metrics.profitFactor)}
          subtitle="Gross profit / Gross loss"
          description="Ratio of gross profit to gross loss - higher is better"
          formula="Gross profit / Gross loss"
          interpretation="Values above 1.5 indicate good risk management"
          goodValue="> 1.5"
          badValue="< 1.0"
          variant={metrics.profitFactor > 1.5 ? "success" : "danger"}
        />
        <AnalyticsCard
          title="Risk/Reward"
          value={formatRatio(metrics.riskRewardRatio)}
          subtitle="Average R:R ratio"
          description="Average risk-to-reward ratio across all trades"
          formula="Average reward / Average risk"
          interpretation="Higher ratios indicate better risk-reward balance"
          goodValue="> 2.0"
          badValue="< 1.0"
          variant={metrics.riskRewardRatio > 2 ? "success" : "danger"}
        />
        <AnalyticsCard
          title="Max Drawdown"
          value={formatCurrency(Math.abs(metrics.maxDrawdown), "currency")}
          subtitle="Largest peak-to-trough"
          description="Maximum decline from peak to subsequent trough"
          formula="Peak value - Lowest value after peak"
          interpretation="Lower drawdowns indicate better capital preservation"
          goodValue="< 10%"
          badValue="> 20%"
          variant="danger"
        />
        <AnalyticsCard
          title="Sharpe Ratio"
          value={formatRatio(metrics.sharpeRatio)}
          subtitle="Risk-adjusted returns"
          description="Risk-adjusted return measure - higher is better"
          formula="(Return - Risk-free rate) / Standard deviation"
          interpretation="Higher values indicate better risk-adjusted performance"
          goodValue="> 1.0"
          badValue="< 0.5"
          variant={metrics.sharpeRatio > 1 ? "success" : "danger"}
        />
      </MetricsGrid>
    </MetricsSection>
  )
})

RiskSlide.displayName = "RiskSlide"
