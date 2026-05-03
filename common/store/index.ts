import { configureStore, Middleware } from "@reduxjs/toolkit"
import chartData, { ChartDataState } from "./chart-data"
import chartDisplay, { ChartDisplayState } from "./chart-display"
import gameSession, { GameSessionState } from "./game-session"
import preferences, { PreferencesState } from "./preferences"
import trading, { TradingState } from "./trading"

export type RootState = {
  gameSession: GameSessionState
  trading: TradingState
  chartData: ChartDataState
  chartDisplay: ChartDisplayState
  preferences: PreferencesState
}

export const makeStore = (initialState?: RootState) =>
  configureStore({
    preloadedState: initialState,
    reducer: {
      gameSession,
      trading,
      chartData,
      chartDisplay,
      preferences,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(preferencesMiddleware),
  })

// Middleware to save preferences to localStorage
const preferencesMiddleware: Middleware =
  (store) => (next) => (action) => {
    const result = next(action)

    // Check if the action affects the preferences slice
    if (
      typeof action === "object" &&
      action &&
      "type" in action &&
      typeof action.type === "string" &&
      action.type.startsWith("preferences/")
    ) {
      const preferencesState = store.getState().preferences
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(
            "gamePreferences",
            JSON.stringify(preferencesState),
          )
        } catch (error) {
          console.warn(
            "Failed to save preferences to localStorage:",
            error,
          )
        }
      }
    }

    return result
  }

export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore["dispatch"]
