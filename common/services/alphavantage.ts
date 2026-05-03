const apiKey = "3K0XJH03ZYYZ0ZZ7"

export const getCandles = async ({
  symbol,
  interval = "60min",
  date = "2025-01",
  size = "compact",
}: {
  symbol: string
  interval?: "1min" | "5min" | "15min" | "30min" | "60min"
  date?: string
  size?: "full" | "compact"
}) => {
  const baseUrl = "https://www.alphavantage.co/query?"
  const response = await fetch(
    baseUrl
      .concat("function=TIME_SERIES_INTRADAY")
      .concat(`&symbol=${symbol}`)
      .concat(`&interval=${interval}`)
      .concat(`&month=${date}`)
      .concat(`&outputsize=${size}`)
      .concat(`&apikey=${apiKey}`),
  )
  const data = await response.json()
  return data
}
