import { PayloadAction, createSlice } from "@reduxjs/toolkit"

export type PreferencesState = {
  soundEnabled: boolean
  fullScreen: boolean
  utcOffset: number
  timezone: string
}

const STORAGE_KEY = "gamePreferences"

// Load preferences from localStorage
const loadFromStorage = (): PreferencesState => {
  if (typeof window === "undefined") {
    return {
      soundEnabled: true,
      fullScreen: false,
      utcOffset: 0,
      timezone: "UTC+1 (London)",
    }
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        soundEnabled: parsed.soundEnabled ?? true,
        fullScreen: parsed.fullScreen ?? false,
        utcOffset: parsed.utcOffset ?? 0,
        timezone: parsed.timezone ?? "UTC+1 (London)",
      }
    }
  } catch (error) {
    console.warn("Failed to load preferences from localStorage:", error)
  }

  return {
    soundEnabled: true,
    fullScreen: false,
    utcOffset: 0,
    timezone: "UTC+1 (London)",
  }
}

const initialState: PreferencesState = loadFromStorage()

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleSound: (state) => {
      state.soundEnabled = !state.soundEnabled
    },
    toggleFullScreen: (state) => {
      state.fullScreen = !state.fullScreen
    },
    setTimezone: (
      state,
      action: PayloadAction<{ offset: number; timezone: string }>,
    ) => {
      state.utcOffset = action.payload.offset
      state.timezone = action.payload.timezone
    },
  },
})

export const { toggleSound, toggleFullScreen, setTimezone } =
  preferencesSlice.actions

// Selectors
export const getSoundEnabled = (state: {
  preferences: PreferencesState
}) => state.preferences.soundEnabled

export const getFullScreen = (state: {
  preferences: PreferencesState
}) => state.preferences.fullScreen

export const getUtcOffset = (state: {
  preferences: PreferencesState
}) => state.preferences.utcOffset

export const getTimezone = (state: { preferences: PreferencesState }) =>
  state.preferences.timezone

export default preferencesSlice.reducer
