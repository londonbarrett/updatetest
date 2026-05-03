"use client"

import { Input } from "@common/ui/input"
import { Label } from "@common/ui/label"
import {
  Candle,
  ChartSet,
  Chart as ChartType,
  Collection,
  MouseCoords,
} from "@types"
import { useCallback, useMemo, useState } from "react"
import { toast } from "sonner"
import { z } from "zod"
import { getChartsetData } from "./actions/chartsets"
import Chart from "./components/chart"
import Breakpoint from "./components/chart/breakpoint"
import CrossHair from "./components/chart/cross-hair"
import EMA from "./components/chart/ema"
import Status from "./components/chart/status"
import ChartsList from "./components/charts-list"
import FilterForm, {
  FormData,
  formSchema,
} from "./components/filter-form"
import { getUTCDate } from "./utils/date"

export type ChartsetProps = {
  collections: Collection[]
  data?: ChartSet
  filter: z.infer<typeof formSchema>
  previewData: Candle[]
}

const getQuery = (data: z.infer<typeof formSchema>) => {
  return `${data.symbol}-${data.interval}-${data.date.toISOString().split("T")[0]}-${data.hour}:${data.minute}:00-${data.count}`
}

const Chartset = ({
  data,
  filter,
  previewData,
  collections,
}: ChartsetProps) => {
  const [preview, setPreview] = useState<Candle[]>(previewData)
  const [breakpoint, setBreakpoint] = useState<MouseCoords | undefined>(
    data?.charts[0]?.breakpoint !== undefined
      ? {
        index: data.charts[0].breakpoint,
        x: 0,
        y: 0,
        candle: previewData[data.charts[0].breakpoint],
      }
      : undefined,
  )
  const [charts, setCharts] = useState<Array<ChartType>>(
    data?.charts || [],
  )
  const [selected, setSelected] = useState<ChartType | undefined>(
    data?.charts[0] || undefined,
  )
  const [UTCOffset, setUTCOffset] = useState<number>(-4)

  const getProcessedData = useMemo(
    () => (data: z.infer<typeof formSchema>) => ({
      ...data,
      date: data.date.toISOString().split("T")[0],
      time: `${data.hour.padStart(2, "0")}:${data.minute.padStart(2, "0")}:00`,
      datetime: new Date(getUTCDate(data.date, data.hour, data.minute)),
      interval: data.interval,
      count: Number(data.count),
    }),
    [previewData],
  )

  const formChangeHandler = useCallback(
    async (data: z.infer<typeof formSchema>) => {
      setBreakpoint(undefined)
      const chartData = await getChartsetData(
        getProcessedData(data).symbol,
        getProcessedData(data).interval,
        getProcessedData(data).datetime.toISOString(),
        getProcessedData(data).count,
      )
      setPreview(chartData)
      setSelected({
        ...getProcessedData(data),
        breakpoint: 0,
        data: chartData,
        query: getQuery(data),
      })
    },
    [getProcessedData, setBreakpoint],
  )

  const formSubmitHandler = useCallback(
    async (data: FormData) => {
      if (charts.find((chart) => chart.query === getQuery(data))) {
        toast.warning("Chart already exists")
        return
      }
      const chart = {
        ...data,
        breakpoint: breakpoint?.index || 0,
        count: getProcessedData(data).count,
        data: preview,
        date: getProcessedData(data).date,
        query: getQuery(data),
      }
      setCharts([...charts, chart])
      setSelected(chart)
    },
    [charts, preview, breakpoint, getProcessedData],
  )

  const deleteHandler = useCallback(
    (query: string) => {
      setCharts(charts.filter((chart) => chart.query !== query))
    },
    [charts],
  )

  const chartClickHandler = useCallback(
    (mouseCoords: MouseCoords) => {
      setBreakpoint(mouseCoords)

      // Update the breakpoint of the selected chart
      if (selected) {
        const updatedChart = {
          ...selected,
          breakpoint: mouseCoords.index,
        }
        setSelected(updatedChart)

        // Update the chart in the charts array
        setCharts((prevCharts) =>
          prevCharts.map((chart) =>
            chart.query === selected.query ? updatedChart : chart,
          ),
        )
      }
    },
    [setBreakpoint, selected, setSelected, setCharts],
  )

  const selectHandler = useCallback(
    (chart: ChartType) => {
      setSelected(chart)
      setPreview(chart.data)
      setBreakpoint({
        index: chart.breakpoint,
        x: 0,
        y: 0,
        candle: chart.data[chart.breakpoint],
      })
    },
    [setSelected, setPreview, setBreakpoint],
  )

  return (
    <div className="flex gap-8 h-[calc(100dvh-9rem)]">
      <div className="flex flex-col gap-8 w-2/5 max-h-full">
        <FilterForm
          defaultValues={filter}
          enabled={breakpoint !== undefined}
          onChange={formChangeHandler}
          onSubmit={formSubmitHandler}
        />
        <ChartsList
          collections={collections}
          data={charts}
          defaultValues={
            data
              ? {
                category: data.category,
                collectionId: data.collectionId,
                difficulty: data.difficulty,
                enabled: data.enabled,
                id: data.id,
                intervals: data.intervals,
                symbols: data.symbols,
                title: data.title,
                totalCharts: data.totalCharts,
                type: data.type,
              }
              : {
                category: "",
                collectionId: "",
                difficulty: "EASY",
                enabled: true,
                intervals: Array.from(
                  new Set(charts.map((chart) => chart.interval)),
                ),
                symbols: Array.from(
                  new Set(charts.map((chart) => chart.symbol)),
                ),
                title: "",
                totalCharts: charts.length,
                type: "TARGETS",
              }
          }
          onDelete={deleteHandler}
          onSelect={selectHandler}
          selected={selected}
        />
      </div>
      {preview && (
        <div className="flex flex-col gap-4 h-full w-full">
          <div className="flex flex-row gap-4 self-end">
            <Label htmlFor="utcOffset">UTC Offset</Label>
            <Input
              className="w-16 self-end"
              id="utcOffset"
              max="12"
              min="-12"
              onChange={(e) => setUTCOffset(Number(e.target.value))}
              type="number"
              value={UTCOffset}
            />
          </div>
          <Chart
            data={preview}
            onClick={chartClickHandler}
          >
            <EMA candles={preview} />
            <Breakpoint value={breakpoint} />
            <Status
              className="translate-x-4 translate-y-8"
              candles={preview}
              showIndex
              symbol={selected?.symbol || filter.symbol}
              interval={selected?.interval || filter.interval}
            />
            <CrossHair UTCOffset={UTCOffset} />
          </Chart>
        </div>
      )}
    </div>
  )
}

Chartset.displayName = "lib.admin.chartset.index"

export default Chartset
