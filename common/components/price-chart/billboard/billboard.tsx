import { useAppSelector } from "@store/hooks"
import { getPins } from "@store/selectors/game-session"
import { memo } from "react"
import { Pin } from "./pin"

export const Billboard = memo(() => {
  const pins = useAppSelector(getPins)

  return (
    <g className="billboard-pins">
      {pins.map((pin) => (
        <Pin
          key={pin.id}
          id={pin.id}
          value={pin.value}
        />
      ))}
    </g>
  )
})

Billboard.displayName = "common.components.price-chart.billboard"
