import { getChartsetById } from "@common/actions/chartsets"
import Navigation from "@common/components/navigation"
import Chartset from "@lib/admin/chartset"
import { getChartsetData } from "@lib/admin/chartset/actions/chartsets"
import { getCollections } from "@lib/admin/chartset/actions/collections"
import { ChartSet as ChartSetType } from "@types"

const filter = {
  count: "200",
  date: new Date("2025-09-16T12:30:00Z"),
  hour: "12",
  interval: "5",
  minute: "30",
  symbol: "EURUSD",
}

export type PageProps = {
  params: Promise<{ id: string[] }>
}

export default async function ChartsetPage({ params }: PageProps) {
  const { id } = await params
  let chartset: ChartSetType | null = null
  if (id) {
    chartset = await getChartsetById(id[0])
  }
  const previewData = chartset
    ? chartset.charts[0].data
    : await getChartsetData(
      filter.symbol,
      filter.interval,
      filter.date.toISOString(),
      Number(filter.count),
    )
  const collections = await getCollections()
  return (
    <Navigation>
      <Chartset
        collections={collections}
        data={chartset || undefined}
        filter={
          chartset
            ? {
              symbol: chartset.charts[0].symbol,
              interval: chartset.charts[0].interval,
              date: new Date(chartset.charts[0].date),
              hour: chartset.charts[0].hour,
              minute: chartset.charts[0].minute,
              count: chartset.charts[0].count.toString(),
            }
            : filter
        }
        previewData={previewData}
      />
    </Navigation>
  )
}
