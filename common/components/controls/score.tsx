import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { getTimeFormat } from "@common/util/format"
import { Icon } from "@iconify/react/dist/iconify.js"
import {
  getChartIndex,
  getTotalCharts,
  getTotalScore,
  getTotalTime,
} from "@store/selectors/game-session"
import { ChartCandlestick, Timer } from "lucide-react"
import { memo } from "react"

const Score = memo(() => {
  const chartIndex = useAppSelector(getChartIndex)
  const totalScore = useAppSelector(getTotalScore)
  const totalCharts = useAppSelector(getTotalCharts)
  const total = useAppSelector(getTotalTime)
  const formatCurrency = useAppSelector(getCurrencyFormatter)

  return (
    <div className="flex gap-2 md:gap-4 items-center justify-center">
      <div className="hidden items-center gap-1 sm:flex md:gap-2 select-none">
        <ChartCandlestick className="size-5 sm:size-6" />
        <span className="font-bold text-md sm:text-xl">
          {`${chartIndex + 1}/${totalCharts}`}
        </span>
      </div>

      <div className="flex items-center gap-1 xs:gap-2 select-none">
        <Timer className="size-5 sm:size-6" />
        <span className="font-bold text-md sm:text-xl">
          {getTimeFormat(total)}
        </span>
      </div>

      <div className="flex items-center gap-1 xs:gap-2 select-none">
        <Icon
          icon="tabler:coin"
          className="text-primary size-5 sm:size-6"
        />
        <span className="font-bold text-md sm:text-xl text-primary">
          {formatCurrency(totalScore)}
        </span>
      </div>
    </div>
  )
})

export default Score
