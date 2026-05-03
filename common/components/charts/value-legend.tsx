import { getValueAxisWidth } from "@store/selectors/chart-display"
import { useAppSelector } from "common/store/hooks"
import { memo } from "react"

export type LegendType = "ENTRY" | "SL" | "TP" | "VALUE"

export type ValueLegendProps = {
  label: string
  type: LegendType
  value: number
}

const getBGColor = (type: LegendType) =>
  ({
    ENTRY: "fill-foreground",
    SL: "fill-pink-300",
    TP: "fill-teal-200",
    VALUE: "fill-foreground",
  })[type]

const getTextColor = (type: LegendType) =>
  ({
    ENTRY: "fill-indigo-900",
    SL: "fill-rose-700",
    TP: "fill-cyan-700",
    VALUE: "fill-indigo-900",
  })[type]

export const ValueLegend = memo(
  ({ label, type, value }: ValueLegendProps) => {
    const valueAxisWidth = useAppSelector(getValueAxisWidth)
    return (
      <g>
        <rect
          className={getBGColor(type)}
          height={20}
          width={valueAxisWidth}
          x={0}
          y={value - 10}
        />
        <text
          className={`${getTextColor(
            type,
          )} [text-anchor:middle] select-none text-2xs`}
          x={valueAxisWidth / 2}
          y={value + 3}
        >
          {label}
        </text>
      </g>
    )
  },
)

ValueLegend.displayName = "game.components.value-axis.value-legend"
