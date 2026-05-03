import { ChartProvider } from "@components/charts/use-local-chart"
import { memo } from "react"
import Chart, { ChartProps } from "./chart"

const Container = memo((props: ChartProps) => {
  return (
    <ChartProvider data={props.data}>
      <Chart {...props} />
    </ChartProvider>
  )
})

Container.displayName = "lib.admin.editor.chart.index"

export default Container
