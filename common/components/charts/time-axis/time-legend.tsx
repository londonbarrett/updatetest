import { memo } from "react"

export type TimeLegendProps = {
  label: string
  x: number
  y: number
}

export const TimeLegend = memo(({ label, x, y }: TimeLegendProps) => (
  <g transform={`translate(${x || 0})`}>
    <rect
      className="fill-indigo-200"
      height="22"
      width="140"
      x={-70}
      y={y}
    />
    <text
      className="[text-anchor:middle] fill-indigo-900 select-none text-2xs"
      x={0}
      y={y + 15}
    >
      {label}
    </text>
  </g>
))

TimeLegend.displayName = "game.components.time-legend"
