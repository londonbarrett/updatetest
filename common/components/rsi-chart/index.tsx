import { Candle } from "@types"
import { memo } from "react"
import ChartContainer, {
  ValueExtractor,
} from "../charts/chart-container"
import Grid from "./grid"
import Status from "./status"
import Line from "./line"
import MovingAverage from "./moving-average"
import ValueAxis from "./value-axis"
import { CrossHair } from "../charts/cross-hair"

export type RSIChartProps = {
  data: Candle[]
}

const extractor: ValueExtractor = (candle: Candle) => [
  candle.RSI,
  candle.RSI_MA,
  15,
  85,
]

const RSIChart = memo(({ data }: RSIChartProps) => {
  return (
    <ChartContainer
      data={data}
      extractor={extractor}
      id="rsi-chart"
    >
      <CrossHair />
      <Grid />
      <ValueAxis />
      <Line data={data} />
      <MovingAverage data={data} />
      <Status data={data} />
    </ChartContainer>
  )
})

RSIChart.displayName = "game.components.rsi-chart"

export default RSIChart
