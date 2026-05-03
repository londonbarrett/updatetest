import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { removePin } from "@store/game-session"
import { useAppDispatch, useAppSelector } from "common/store/hooks"
import { memo, useCallback, useEffect } from "react"

export type PinProps = {
  id: number
  value: number
}

export const Pin = memo(({ id, value }: PinProps) => {
  const dispatch = useAppDispatch()
  const formatCurrency = useAppSelector(getCurrencyFormatter)

  // Animation complete handler
  const animationCompleteHandler = useCallback(
    () => dispatch(removePin(id)),
    [dispatch, id],
  )

  // Auto remove after animation duration
  useEffect(() => {
    const removeTimer = setTimeout(animationCompleteHandler, 3500) // 3.5 seconds total
    return () => clearTimeout(removeTimer)
  }, [animationCompleteHandler])

  return (
    <text
      x="50%"
      y="50%"
      textAnchor="middle"
      dominantBaseline="middle"
      className="select-none pointer-events-none animate-pin-bounce text-[140px] font-extrabold fill-yellow-400"
      style={{
        transformOrigin: "center",
      }}
    >
      {formatCurrency(value, "currency")}
    </text>
  )
})

Pin.displayName = "game.components.price-chart.billboard.pin"
