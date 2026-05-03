import { useAppSelector } from "@common/store/hooks"
import { useLocalChart } from "@components/charts/use-local-chart"
import { getCurrencyFormatter } from "@store/selectors/game-session"
import { Candle } from "@types"
import { memo } from "react"

export type StatusProps = {
  candles: Candle[]
  className?: string
  showIndex?: boolean
  symbol: string
  interval: string
}

const Status = memo(
  ({
    candles,
    className,
    showIndex = false,
    symbol,
    interval,
  }: StatusProps) => {
    const { mouseCoords } = useLocalChart()
    const formatCurrency = useAppSelector(getCurrencyFormatter)
    return (
      <g className={className}>
        <text
          className="fill-slate-200 select-none text-sm font-bold"
          y={0}
        >
          {`${symbol} - ${interval}`}
        </text>
        <text
          className="fill-slate-200 select-none text-xs"
          y={20}
        >
          {candles[mouseCoords.index] ? (
            <tspan>
              {showIndex && `i: ${mouseCoords.index} `}O:{" "}
              {formatCurrency(candles[mouseCoords.index].open)} H:{" "}
              {formatCurrency(candles[mouseCoords.index].high)} L:{" "}
              {formatCurrency(candles[mouseCoords.index].low)} C:{" "}
              {formatCurrency(candles[mouseCoords.index].close)}
            </tspan>
          ) : (
            <tspan>
              {showIndex && `i: ${mouseCoords.index} `}O: -- H: -- L: --
              C: --
            </tspan>
          )}
        </text>
      </g>
    )
  },
)

Status.displayName = "lib.admin.editor.chart.status"

export default Status
