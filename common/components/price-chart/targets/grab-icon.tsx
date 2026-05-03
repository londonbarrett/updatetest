import { TargetType } from "@types"
import { Grab, Hand } from "lucide-react"
import { FC, memo, useEffect, useRef, useState } from "react"

export type GrabIconProps = {
  type: TargetType
  x: number
  y: number
}

const GrabIcon: FC<GrabIconProps> = memo(({ type, x, y }) => {
  const [toggle, setToggle] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const toggleIcon = () => {
    setToggle((prev) => !prev)
    timerRef.current = setTimeout(toggleIcon, 500)
  }
  useEffect(() => {
    timerRef.current = setTimeout(toggleIcon, 500)
    return () => {
      clearTimeout(timerRef.current || 0)
    }
  }, [])
  return toggle ? (
    <Grab
      className={
        type === "TP"
          ? "fill-cyan-700 stroke-teal-200"
          : "fill-rose-700 stroke-pink-300"
      }
      x={x}
      y={y}
    />
  ) : (
    <Hand
      className={
        type === "TP"
          ? "fill-cyan-700 stroke-teal-200"
          : "fill-rose-700 stroke-pink-300"
      }
      x={x}
      y={y}
    />
  )
})

export default GrabIcon
