import { Badge } from "@ui/badge"
import { cn } from "@common/util/shadcn"
import { ChartSetDifficulty } from "@types"

export type DifficultyBadgeProps = {
  value: ChartSetDifficulty
  variant?: "default" | "flat" | "outline"
  size?: "sm" | "md" | "lg"
  className?: string
  showNumber?: boolean
}

const getDifficultyColor = (difficulty: ChartSetDifficulty) => {
  switch (difficulty) {
    case "EASY":
      return "bg-blue-800/20 text-blue-400 border-blue-400"
    case "MEDIUM":
      return "bg-yellow-800/20 text-yellow-400 border-yellow-400"
    case "HARD":
      return "bg-rose-800/20 text-rose-400 border-rose-400"
    default:
      return "bg-slate-800/20 text-slate-400 border-slate-400"
  }
}

const getDifficultyLabel = (difficulty: ChartSetDifficulty) => {
  switch (difficulty) {
    case "EASY":
      return "Rookie"
    case "MEDIUM":
      return "Seasoned"
    case "HARD":
      return "Expert"
    default:
      return "Unknown"
  }
}

const getSizeClasses = (size: DifficultyBadgeProps["size"]) => {
  switch (size) {
    case "sm":
      return "text-2xs px-2 py-1"
    case "lg":
      return "text-sm px-3 py-1.5"
    case "md":
    default:
      return "text-xs px-2.5 py-1"
  }
}

export function DifficultyBadge({
  value,
  variant = "outline",
  size = "sm",
  className,
  showNumber = false,
}: DifficultyBadgeProps) {
  const colorClasses = getDifficultyColor(value)
  const sizeClasses = getSizeClasses(size)
  const label = getDifficultyLabel(value)
  const displayText = showNumber ? `${label} (${value})` : label

  return (
    <Badge
      className={cn(
        colorClasses,
        sizeClasses,
        "font-medium",
        className
      )}
      variant={variant}
    >
      {displayText}
    </Badge>
  )
}
