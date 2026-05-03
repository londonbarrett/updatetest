import { RootState } from ".."

export const getCandleCount = (state: RootState) =>
  state.chartData.candleCount

export const getData = (state: RootState) => state.chartData.data
