import { getGameStatus } from "@store/selectors/game-session"
import { useAppDispatch, useAppSelector } from "@store/hooks"
import { startPartial, endPartial } from "@store/game-session"
import { useCallback, useEffect, useRef } from "react"

export const useTimer = () => {
  const dispatch = useAppDispatch()
  const status = useAppSelector(getGameStatus)
  const ticker = useRef<VoidFunction>(() => null)
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null)

  const pause = useCallback(() => {
    if (timeoutId.current) {
      clearTimeout(timeoutId.current)
    }
    dispatch(endPartial(new Date().getTime()))
  }, [dispatch])

  const resume = useCallback(() => {
    dispatch(startPartial(new Date().getTime()))
    timeoutId.current = setTimeout(ticker.current, 50)
  }, [dispatch])

  ticker.current = () => {
    dispatch(endPartial(new Date().getTime()))
    if (status === "INPUT") {
      dispatch(startPartial(new Date().getTime()))
      timeoutId.current = setTimeout(ticker.current, 50)
    }
  }

  useEffect(() => {
    if (status === "INPUT") {
      resume()
    } else if (status === "REVEAL") {
      pause()
    }
    return () => {
      if (timeoutId.current) {
        clearTimeout(timeoutId.current)
      }
    }
  }, [status, resume, pause])
}
