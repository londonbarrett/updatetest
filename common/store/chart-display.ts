import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { Candle, MouseCoords } from "@types"

export type ChartInfo = {
  id: string
  height: number
  maxValue: number
  minValue: number
  width: number
}

export type ChartDisplayState = {
  charts: Record<string, ChartInfo>
  mouseCoords: MouseCoords
  valueAxisWidth: number
  width: number
}

const initialState: ChartDisplayState = {
  charts: {},
  mouseCoords: {
    candle: undefined,
    chartId: undefined,
    index: 0,
    x: 0,
    y: 0,
  },
  valueAxisWidth: 60,
  width: 0,
}

const chartDisplaySlice = createSlice({
  initialState,
  name: "chartDisplay",
  reducers: {
    initChart: (
      state,
      action: PayloadAction<{
        data: Candle[]
        maxValue: number
        minValue: number
        id: string
      }>,
    ) => {
      state.charts[action.payload.id] = {
        ...state.charts[action.payload.id],
        id: action.payload.id,
        maxValue: action.payload.maxValue,
        minValue: action.payload.minValue,
      }
    },
    setMouseCoords: (state, action: PayloadAction<MouseCoords>) => {
      state.mouseCoords = action.payload
    },
    resizeChart: (
      state,
      action: PayloadAction<{
        id: string
        height: number
        width: number
      }>,
    ) => {
      state.width = action.payload.width
      state.charts[action.payload.id] = {
        ...state.charts[action.payload.id],
        id: action.payload.id,
        height: action.payload.height,
        width: action.payload.width,
      }
    },
  },
})

export const { initChart, setMouseCoords, resizeChart } =
  chartDisplaySlice.actions

export default chartDisplaySlice.reducer
