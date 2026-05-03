import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { ChartSetInfo } from "@types"
import { calculateTradingMetrics } from "@util/analytics"
import { useMemo } from "react"

type PerformanceProps = {
  data: ChartSetInfo
}

const getWinRateColor = (winRate?: number) => {
  if (!winRate) return "text-gray-500"
  const rate = winRate * 100
  if (rate >= 70) return "text-green-600"
  if (rate >= 50) return "text-yellow-600"
  return "text-red-600"
}

const getTextColor = (value?: number) => {
  if (value && value > 0) return "text-green-600"
  return "text-red-600"
}

const Performance = ({ data }: PerformanceProps) => {
  const formatCurrency = useAppSelector(getCurrencyFormatter)

  // Calculate analytics from raw scores on the client
  const metrics = useMemo(() => {
    if (data.scores && data.scores.length > 0 && data.totalTime) {
      return calculateTradingMetrics(data.scores, data.totalTime)
    }
    return null
  }, [data.scores, data.totalTime])

  return (
    <div className="flex flex-col gap-3 bg-foreground p-3 rounded-lg text-secondary-foreground text-sm">
      <div className="flex justify-between">
        <span>Score:</span>
        <span
          className={`font-semibold ${getTextColor(data.totalScore)}`}
        >
          {formatCurrency(data.totalScore ?? 0, "currency")}
        </span>
      </div>
      <div className="flex justify-between">
        <span>Win Rate:</span>
        <span
          className={`font-semibold ${getWinRateColor(metrics?.winRate)}`}
        >
          {((metrics?.winRate || 0) * 100).toFixed(1)}%
        </span>
      </div>
      <div className="flex justify-between">
        <span>Risk Reward Ratio:</span>
        <span
          className={`font-semibold ${getTextColor(metrics?.riskRewardRatio)}`}
        >
          {(metrics?.riskRewardRatio || 0).toFixed(2)}
        </span>
      </div>
      <div className="flex justify-between">
        <span>Profit Factor:</span>
        <span
          className={`font-semibold ${getTextColor(metrics?.profitFactor)}`}
        >
          {(metrics?.profitFactor || 0).toFixed(2)}
        </span>
      </div>
      <div className="flex justify-between">
        <span>Time:</span>
        <span className="font-semibold">
          {Math.floor((data.totalTime || 0) / 60)}m{" "}
          {(data.totalTime || 0) % 60}s
        </span>
      </div>
      {/* <ResultsDialog>
        <Button
          className="w-full border"
          variant="secondary"
          size="sm"
        >
          <ChartNoAxesCombined />
          Show Full Report
        </Button>
      </ResultsDialog> */}
    </div>
  )
}

Performance.displayName = "components.game-card.performance"

export default Performance
