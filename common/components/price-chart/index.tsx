import LogoSmall from "@common/components/icons/logo-small"
import { getShowTargets } from "@common/store/selectors/trading"
import { useAppSelector } from "@store/hooks"
import { Candle, Chart } from "@types"
import { memo } from "react"
import ChartContainer, {
  ValueExtractor,
} from "../charts/chart-container"
import { Billboard } from "./billboard"
import { CrossHair } from "../charts/cross-hair"
import MovingAverage from "./moving-average"
import { Graph } from "./graph"
import { Grid } from "./grid"
import { Status } from "./status"
import Symbol from "./symbol"
import { Targets } from "./targets"
import { ValueAxis } from "./value-axis"

export type PriceChartProps = {
  chart: Chart
}

const extractor: ValueExtractor = (candle: Candle) => [
  candle.high,
  candle.low,
  candle.EMA_200,
]

const PriceChart = memo(({ chart }: PriceChartProps) => {
  const showTargets = useAppSelector(getShowTargets)
  return (
    <ChartContainer
      data={chart.data}
      extractor={extractor}
      id="price-chart"
    >
      <Symbol
        symbol={chart?.symbol}
        interval={chart?.interval}
      />
      <Grid />
      <ValueAxis />
      <Status data={chart.data} />
      <MovingAverage data={chart.data} />
      <Graph data={chart.data} />
      <CrossHair />
      {showTargets && <Targets />}
      <Billboard />
      <LogoSmall className="translate-x-4 translate-y-4" />
    </ChartContainer>
  )
})

PriceChart.displayName = "common.components.price-chart"

export default PriceChart
