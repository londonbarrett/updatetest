"use server"

import { parseCSV } from "@common/util/data"
import { Candle } from "@types"
import { readFileSync } from "fs"
import { join, dirname } from "path"
import { filterByDate } from "../utils/date"

const csvFields = [
  "close",
  "high",
  "low",
  "open",
  "time",
  "EMA",
  "Volume",
  "RSI",
  "RSI-based MA",
  "MACD",
  "Signal",
]

export const getChartsetData = async (
  symbol: string,
  interval: string,
  date: string,
  count: number,
): Promise<Candle[]> => {
  try {
    const filePath = join(
      dirname(new URL(import.meta.url).pathname),
      "data",
      `${symbol}-${interval}.csv`,
    )
    const csv = readFileSync(filePath, "utf8")
    const data = parseCSV(csv, csvFields)

    const filteredData = filterByDate(data, new Date(date))

    // Slice the data first to limit the number of records
    const slicedData = filteredData.slice(0, Number(count))

    const processedData = slicedData.map(
      (item: Record<string, string | number>) => ({
        close: parseFloat(item.close as string),
        high: parseFloat(item.high as string),
        low: parseFloat(item.low as string),
        open: parseFloat(item.open as string),
        time: item.time as string,
        EMA_200:
          item.EMA && item.EMA !== "NaN"
            ? parseFloat(item.EMA as string)
            : 0,
        Volume:
          item.Volume && item.Volume !== "NaN"
            ? parseFloat(item.Volume as string)
            : 0,
        RSI:
          item.RSI && item.RSI !== "NaN"
            ? parseFloat(item.RSI as string)
            : 0,
        RSI_MA:
          item["RSI-based MA"] && item["RSI-based MA"] !== "NaN"
            ? parseFloat(item["RSI-based MA"] as string)
            : 0,
        MACD:
          item.MACD && item.MACD !== "NaN"
            ? parseFloat(item.MACD as string)
            : 0,
        MACD_SIGNAL:
          item.Signal && item.Signal !== "NaN"
            ? parseFloat(item.Signal as string)
            : 0,
      }),
    )

    return processedData as unknown as Candle[]
  } catch (err) {
    console.error("Error loading chart data:", err)
    return []
  }
}
