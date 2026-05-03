import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Candle } from "@types"

export type ChartDataState = {
  candleCount: number
  data: Candle[]
}

const initialState: ChartDataState = {
  candleCount: 0,
  data: [],
}

const chartDataSlice = createSlice({
  initialState,
  name: "chartData",
  reducers: {
    init: (state, action: PayloadAction<Candle[]>) => {
      state.candleCount = 0
      state.data = action.payload
    },
    pushCandle: (state) => {
      state.candleCount++
    },
  },
})

export const { init, pushCandle } = chartDataSlice.actions

export default chartDataSlice.reducer
