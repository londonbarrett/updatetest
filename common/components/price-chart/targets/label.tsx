import { useAppSelector } from "@common/store/hooks"
import { getCurrencyFormatter } from "@common/store/selectors/game-session"
import { GameStatus, TargetType } from "@types"
import clsx from "clsx"
import { memo } from "react"

export type LabelProps = {
  breakpoint: number
  columnWidth: number
  entry: number
  labelWidth: number
  moving: boolean
  status: GameStatus
  type: TargetType
  value: number
  valueRef: React.RefObject<SVGTextElement | null>
}

const Label = memo(
  ({
    breakpoint,
    columnWidth,
    entry,
    labelWidth,
    moving,
    status,
    type,
    value,
    valueRef,
  }: LabelProps) => {
    const formatCurrency = useAppSelector(getCurrencyFormatter)
    return (
      <g
        className={clsx(
          moving && "cursor-grabbing",
          status === "INPUT" && "cursor-grab",
        )}
        transform={`translate(${breakpoint * columnWidth + 20}, 0)`}
      >
        <rect
          className={
            type === "TP"
              ? "fill-cyan-700 stroke-teal-200"
              : "fill-rose-700 stroke-pink-300"
          }
          height={32}
          rx={4}
          ry={4}
          width={labelWidth + 18}
          y={-16}
        />
        <text
          className={clsx("select-none text-sm", {
            "fill-teal-200": type === "TP",
            "fill-pink-300": type === "SL",
          })}
          ref={valueRef}
          x={8}
          y={5}
        >
          <tspan className="font-bold">{type}</tspan> |
          {type === "TP" || value === entry ? " " : " -"}
          {formatCurrency(Math.abs(value - entry))}
        </text>
      </g>
    )
  },
)

Label.displayName = "targets.Label"

export default Label
