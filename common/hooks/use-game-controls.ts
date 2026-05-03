import { useSound } from "@hooks/use-sound"
import {
  next as nextAction,
  resetBillboard,
  restartGame,
  resetTimer,
} from "@store/game-session"
import { useAppDispatch } from "@store/hooks"
import { setTargetAlert } from "@store/trading"
import { TargetType } from "@types"
import { useCallback } from "react"

export const useGameControls = () => {
  const playSound = useSound()
  const dispatch = useAppDispatch()

  const next = useCallback(() => {
    dispatch(resetBillboard())
    dispatch(nextAction())
  }, [dispatch])

  const restart = useCallback(() => {
    dispatch(restartGame())
    dispatch(resetTimer())
  }, [dispatch])

  const showTargetAlert = useCallback(
    (type: TargetType) => {
      playSound("targetAlert")
      dispatch(setTargetAlert({ type }))
    },
    [playSound, dispatch],
  )

  return {
    next,
    restart,
    showTargetAlert,
  }
}
