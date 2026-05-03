import { PayloadAction, createSlice } from "@reduxjs/toolkit"
import { Operation, TargetType } from "@types"

export type TradingState = {
  entry: number
  operation?: Operation
  // stores the position price when price hits the entry price
  position?: number
  // stores the result of the trade
  result?: number
  stopLoss?: number
  takeProfit?: number
  targetAlert: { type?: TargetType }
}

const initialState: TradingState = {
  entry: 0,
  targetAlert: { type: undefined },
}

const tradingSlice = createSlice({
  initialState,
  name: "trading",
  reducers: {
    setEntry: (
      state,
      action: PayloadAction<{
        entry: number
        SLDiff?: number
        TPDiff?: number
      }>,
    ) => {
      state.stopLoss =
        action.payload.entry + (action.payload.SLDiff || 0)
      state.takeProfit =
        action.payload.entry + (action.payload.TPDiff || 0)
      state.entry = action.payload.entry
      state.targetAlert = { type: undefined }
    },
    setInitialEntry: (state, action: PayloadAction<number>) => {
      state.entry = action.payload
      state.position = undefined
      state.result = undefined
      state.stopLoss = action.payload
      state.takeProfit = action.payload
    },
    setPosition: (state, action: PayloadAction<number>) => {
      state.position = action.payload
    },
    setResult: (state, action: PayloadAction<number>) => {
      state.result = action.payload
    },
    setStopLoss: (state, action: PayloadAction<number>) => {
      state.stopLoss = action.payload
      state.targetAlert = { type: undefined }
    },
    setTakeProfit: (state, action: PayloadAction<number>) => {
      state.takeProfit = action.payload
      const operation = state.entry < action.payload ? "BUY" : "SELL"
      if (state.operation && state.operation !== operation) {
        state.stopLoss = state.entry
      }
      state.operation = operation
      state.targetAlert = { type: undefined }
    },
    setTargetAlert: (
      state,
      action: PayloadAction<{ type?: TargetType }>,
    ) => {
      state.targetAlert = action.payload
    },
    resetTrading: (state) => {
      state.entry = 0
      state.operation = undefined
      state.position = undefined
      state.result = undefined
      state.stopLoss = undefined
      state.takeProfit = undefined
      state.targetAlert = { type: undefined }
    },
  },
})

export const {
  setEntry,
  setInitialEntry,
  setPosition,
  setResult,
  setStopLoss,
  setTakeProfit,
  setTargetAlert,
  resetTrading,
} = tradingSlice.actions

export default tradingSlice.reducer
