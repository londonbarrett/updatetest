import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { TradingMetrics } from "@types"
import { memo } from "react"
import { AnalyticsCard } from "./analytics-card"
import { MetricsGrid } from "./metrics-grid"
import { MetricsSection } from "./metrics-section"

export type TradeAnalysisSlideProps = {
  metrics: TradingMetrics
}

export const TradeAnalysisSlide = memo(
  ({ metrics }: TradeAnalysisSlideProps) => {
    const formatCurrency = useAppSelector(getCurrencyFormatter)
    return (
      <MetricsSection
        title="Trade Analysis"
        description="Individual trade performance breakdown"
      >
        <MetricsGrid>
          <AnalyticsCard
            title="Best Trade"
            value={formatCurrency(metrics.bestTrade, "currency")}
            subtitle="Highest single profit"
            description="Most profitable single trade"
            interpretation="Shows your maximum winning potential"
            goodValue="High positive"
            badValue="Low or negative"
            variant="success"
          />
          <AnalyticsCard
            title="Worst Trade"
            value={formatCurrency(metrics.worstTrade, "currency")}
            subtitle="Largest single loss"
            description="Most losing single trade"
            interpretation="Shows your maximum risk exposure"
            goodValue="Small negative"
            badValue="Large negative"
            variant="danger"
          />
          <AnalyticsCard
            title="Max Wins"
            value={metrics.consecutiveWins}
            subtitle="Consecutive wins"
            description="Longest streak of winning trades"
            interpretation="Shows trading consistency and momentum"
            goodValue="> 3"
            badValue="< 1"
          />
          <AnalyticsCard
            title="Max Losses"
            value={metrics.consecutiveLosses}
            subtitle="Consecutive losses"
            description="Longest streak of losing trades"
            interpretation="Shows potential for emotional trading"
            goodValue="< 2"
            badValue="> 4"
          />
        </MetricsGrid>
      </MetricsSection>
    )
  },
)

TradeAnalysisSlide.displayName = "TradeAnalysisSlide"
