import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import {
  Chart,
  ChartScore,
  ChartSet,
  ChartSetInfo,
  GameStatus,
  Pin,
} from "@types"

export type GameSessionState = {
  // Chart progression
  charts: Chart[]
  chartIndex: number
  info?: Partial<ChartSetInfo>
  status: GameStatus

  // Scoring
  score: ChartScore[]

  // Timing
  partials: { start: number; end?: number }[]

  // Visual feedback
  pins: Pin[]
}

const initialState: GameSessionState = {
  charts: [],
  chartIndex: -1,
  info: undefined,
  score: [],
  status: "STEADY",
  partials: [],
  pins: [],
}

const gameSessionSlice = createSlice({
  name: "gameSession",
  initialState,
  reducers: {
    // Chart progression actions
    initGame: (state, action: PayloadAction<ChartSet>) => {
      state.charts = action.payload.charts
      state.chartIndex = -1
      state.score = []
      state.partials = []
      state.pins = []
      state.info = {
        category: action.payload.category,
        difficulty: action.payload.difficulty,
        id: action.payload.id,
        intervals: action.payload.intervals,
        symbols: action.payload.symbols,
        title: action.payload.title,
        totalCharts: action.payload.totalCharts,
        type: action.payload.type,
      }
    },
    next: (state) => {
      state.chartIndex++
      state.status = "STEADY"
    },
    restartGame: (state) => {
      state.chartIndex = 0
      state.score = []
      state.partials = []
      state.pins = []
      state.status = "STEADY"
    },
    setStatus: (state, action: PayloadAction<GameStatus>) => {
      state.status = action.payload
    },

    // Scoring actions
    addScore: (state, action: PayloadAction<ChartScore>) => {
      state.score.push(action.payload)
    },

    // Timing actions
    startPartial: (state, action: PayloadAction<number>) => {
      state.partials.push({ start: action.payload })
    },
    endPartial: (state, action: PayloadAction<number>) => {
      const currentPartial = state.partials[state.partials.length - 1]
      if (currentPartial && !currentPartial.end) {
        currentPartial.end = action.payload
      }
    },
    resetTimer: (state) => {
      state.partials = []
    },

    // Visual feedback actions
    addPin: (state, action: PayloadAction<Pin>) => {
      state.pins.push(action.payload)
    },
    removePin: (state, action: PayloadAction<number>) => {
      state.pins = state.pins.filter((pin) => pin.id !== action.payload)
    },
    resetBillboard: (state) => {
      state.pins = []
    },

    // Reset all game session state
    resetSession: (state) => {
      state.charts = []
      state.chartIndex = -1
      state.info = undefined
      state.score = []
      state.status = "STEADY"
      state.partials = []
      state.pins = []
    },
  },
})

export const {
  initGame,
  next,
  restartGame,
  setStatus,
  addScore,
  startPartial,
  endPartial,
  resetTimer,
  addPin,
  removePin,
  resetBillboard,
  resetSession,
} = gameSessionSlice.actions

export default gameSessionSlice.reducer
