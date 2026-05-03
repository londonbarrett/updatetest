import { getCandleCount } from "@common/store/selectors/chart-data"
import { useAppSelector } from "@store/hooks"
import { getMouseCoords } from "@store/selectors/chart-display"
import { Candle } from "@types"
import { memo } from "react"

export type StatusProps = {
  data: Candle[]
}

const Status = memo(({ data }: StatusProps) => {
  const candleCount = useAppSelector(getCandleCount)
  const mouseCoords = useAppSelector(getMouseCoords)

  const currentCandle = data[mouseCoords.index]
  const hasValidData = mouseCoords.index < candleCount && currentCandle

  return (
    <g className="translate-x-4 translate-y-6">
      <text
        x={0}
        y={4}
        className={`select-none text-xs ${hasValidData ? "fill-blue-500" : "fill-foreground"
          }`}
      >
        RSI 14:{" "}
        {hasValidData
          ? currentCandle.RSI?.toFixed(2) ?? "--"
          : "--"}
      </text>
      <text
        x={0}
        y={24}
        className={`select-none text-xs ${hasValidData ? "fill-yellow-400" : "fill-foreground"
          }`}
      >
        MA 14:{" "}
        {hasValidData
          ? currentCandle.RSI_MA?.toFixed(2) ?? "--"
          : "--"}
      </text>
    </g>
  )
})

Status.displayName = "common.components.rsi-chart.status"

export default Status
