import { ChartContext } from "@common/hooks/use-chart"
import { useAppSelector } from "@store/hooks"
import { getHeight } from "@store/selectors/chart-display"
import {
  getChartIndex,
  getTotalCharts,
  getTotalScore,
} from "@store/selectors/game-session"
import { memo, use } from "react"

export const Score = memo(() => {
  const { id } = use(ChartContext)
  const chartIndex = useAppSelector(getChartIndex)
  const totalScore = useAppSelector(getTotalScore)
  const totalCharts = useAppSelector(getTotalCharts)
  const height = useAppSelector((state) => getHeight(state, id))
  return (
    <>
      <text
        className="fill-slate-200"
        x={10}
        y={height - 50}
      >
        {chartIndex + 1}/{totalCharts}
      </text>
      <text
        className="fill-slate-200"
        x={10}
        y={height - 20}
      >
        Score: {totalScore.toFixed(2)}
      </text>
    </>
  )
})

Score.displayName = "game.components.Score"
