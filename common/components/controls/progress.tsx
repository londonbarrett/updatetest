import clsx from "clsx"
import { memo } from "react"

type ProgressProps = {
  current: number
  total: number
}

export const Progress = memo(({
  current,
  total,
}: ProgressProps) => {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100)

  return (
    <div className={clsx(
      "w-full h-0.5",
      "bg-slate-600",
      "rounded-full overflow-hidden",
      "absolute top-0 left-0"
    )}>
      <div
        className={clsx(
          "h-full rounded-full",
          "bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500",
          "transition-all duration-500 ease-out"
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
})

Progress.displayName = "controls.progress"
