import { useAppSelector } from "@store/hooks"
import {
  getCandleWidth,
  getColumnWidth,
} from "@store/selectors/chart-display"
import { Candle } from "@types"
import { memo } from "react"
import CandleComponent from "./candle"
import { getCandleCount } from "@common/store/selectors/chart-data"

export type GraphProps = {
  data: Candle[]
}

export const Graph = memo(({ data }: GraphProps) => {
  const candleCount = useAppSelector(getCandleCount)
  const candleWidth = useAppSelector(getCandleWidth)
  const columnWidth = useAppSelector(getColumnWidth)
  return (
    <g>
      {data.slice(0, candleCount).map((candle, i) => (
        <CandleComponent
          data={candle}
          key={candle.time}
          width={candleWidth}
          x={columnWidth * i + columnWidth * 0.15}
        />
      ))}
    </g>
  )
})

Graph.displayName = "game.components.graph"
