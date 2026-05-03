import { useAppSelector } from "@common/store/hooks"
import {
  getChartIndex,
  getGameStatus,
  getTotalCharts,
} from "@common/store/selectors/game-session"
import {
  getEntry,
  getStopLoss,
  getTakeProfit,
} from "@common/store/selectors/trading"
import { useGameControls } from "@hooks/use-game-controls"
import { Button } from "@ui/button"
import { ChartCandlestick, CircleArrowRight, Eye } from "lucide-react"
import { memo, useCallback, useMemo } from "react"

type ActionButtonProps = {
  className?: string
  onResume: VoidFunction
}

const ActionButton = memo(({ className, onResume }: ActionButtonProps) => {
  const { showTargetAlert } = useGameControls()
  const { next, restart } = useGameControls()

  const chartIndex = useAppSelector(getChartIndex)
  const status = useAppSelector(getGameStatus)
  const entry = useAppSelector(getEntry)
  const stopLoss = useAppSelector(getStopLoss)
  const takeProfit = useAppSelector(getTakeProfit)
  const totalCharts = useAppSelector(getTotalCharts)

  const canProceed = stopLoss !== entry && takeProfit !== entry

  const onClickSteady = useCallback(() => {
    if (status !== "STEADY") return
    if (chartIndex < totalCharts - 1 || chartIndex === -1) {
      next()
    } else if (chartIndex === totalCharts - 1) {
      restart()
    }
  }, [chartIndex, next, restart, status, totalCharts])

  const actionLabel = useMemo(() => {
    if (chartIndex === -1) {
      return "Start"
    } else {
      if (status === "STEADY") {
        if (chartIndex === totalCharts - 1) {
          return "Play again"
        }
        return "Next"
      } else if (status === "INPUT") {
        return "Reveal"
      } else {
        return "Drawing"
      }
    }
  }, [chartIndex, status, totalCharts])

  const onClick = useCallback(() => {
    if (status === "INPUT") {
      if (canProceed) onResume()
      else showTargetAlert(takeProfit === entry ? "TP" : "SL")
    }
  }, [canProceed, entry, onResume, showTargetAlert, status, takeProfit])

  return (
    <Button
      className={className}
      disabled={chartIndex >= totalCharts || status === "START" || status === "REVEAL"}
      onClick={status === "STEADY" ? onClickSteady : onClick}
    >
      {(status === "START" || status === "REVEAL") && (
        <ChartCandlestick />
      )}
      {status === "INPUT" && <Eye />}
      {status === "STEADY" && <CircleArrowRight />}
      {actionLabel}
    </Button>
  )
})

ActionButton.displayName = "Controls.ActionButton"

export default ActionButton
