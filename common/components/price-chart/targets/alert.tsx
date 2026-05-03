import { TargetType } from "@types"
import clsx from "clsx"
import { memo, useEffect, useState } from "react"
import GrabIcon from "./grab-icon"

export type AlertProps = {
  breakpoint: number
  columnWidth: number
  type: TargetType
  alertRef: React.RefObject<SVGTextElement | null>
  targetAlert: {
    type?: TargetType
  }
}

const Alert = memo(
  ({
    breakpoint,
    columnWidth,
    type,
    alertRef,
    targetAlert,
  }: AlertProps) => {
    const [animationKey, setAnimationKey] = useState(0)

    useEffect(() => {
      setAnimationKey((prev) => prev + 1)
    }, [targetAlert])

    return (
      <g transform={`translate(${breakpoint * columnWidth + 20}, 0)`}>
        <g
          key={`${type}-${animationKey}`}
          className={clsx("animate-pop", "cursor-grab")}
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
            width={
              (alertRef.current?.getClientRects()[0].width || 0) + 48
            }
            y={-16}
          />
          <GrabIcon
            type={type}
            x={8}
            y={-12}
          />
          <text
            className={clsx("select-none text-sm", {
              "fill-teal-200": type === "TP",
              "fill-pink-300": type === "SL",
            })}
            ref={alertRef}
            x={38}
            y={5}
          >
            Set
            <tspan className="font-bold">
              {type === "TP" ? " Take Profit" : " Stop Loss"}
            </tspan>{" "}
            to continue
          </text>
        </g>
      </g>
    )
  },
)

Alert.displayName = "targets.Alert"

export default Alert
