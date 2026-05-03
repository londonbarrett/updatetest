import { createAsyncThunk } from "@reduxjs/toolkit"
import { resetSession } from "../game-session"
import { resetTrading } from "../trading"

/**
 * Coordinated reset action that resets all game state slices
 * This ensures consistent state cleanup across all slices
 */
export const resetGame = createAsyncThunk(
  "gameSession/resetGameState",
  async (_, { dispatch }) => {
    // Reset all slices in the correct order
    dispatch(resetSession())
    dispatch(resetTrading())
  },
)
