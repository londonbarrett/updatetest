import { Badge } from "@ui/badge"
import { memo } from "react"

export type PerformanceGrade = "A+" | "A" | "B" | "C" | "D" | "F"

export type PerformanceBadgeProps = {
  grade: PerformanceGrade
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
  className?: string
}

const getGradeStyles = (grade: PerformanceGrade) => {
  switch (grade) {
    case "A+":
      return "bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-600"
    case "A":
      return "bg-gradient-to-r from-green-400 to-green-500 text-white border-green-500"
    case "B":
      return "bg-gradient-to-r from-blue-400 to-blue-500 text-white border-blue-500"
    case "C":
      return "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white border-yellow-500"
    case "D":
      return "bg-gradient-to-r from-orange-400 to-orange-500 text-white border-orange-500"
    case "F":
      return "bg-gradient-to-r from-red-400 to-red-500 text-white border-red-500"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getGradeLabel = (grade: PerformanceGrade) => {
  switch (grade) {
    case "A+":
      return "Excellent"
    case "A":
      return "Very Good"
    case "B":
      return "Good"
    case "C":
      return "Average"
    case "D":
      return "Below Average"
    case "F":
      return "Poor"
    default:
      return "Unknown"
  }
}

const getSizeStyles = (size: PerformanceBadgeProps["size"]) => {
  switch (size) {
    case "sm":
      return "text-sm w-8 h-8 flex items-center justify-center"
    case "lg":
      return "text-2xl w-20 h-20 flex items-center justify-center"
    default:
      return "text-xl w-16 h-16 flex items-center justify-center"
  }
}

export const PerformanceBadge = memo(({
  grade,
  size = "md",
  showLabel = false,
  className = ""
}: PerformanceBadgeProps) => {
  const gradeStyles = getGradeStyles(grade)
  const sizeStyles = getSizeStyles(size)
  const label = getGradeLabel(grade)

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <Badge
        variant="outline"
        className={`${gradeStyles} ${sizeStyles} font-bold border-2 rounded-full`}
      >
        {grade}
      </Badge>
      {showLabel && (
        <span className="text-sm text-muted-foreground font-medium">
          {label}
        </span>
      )}
    </div>
  )
})

PerformanceBadge.displayName = "PerformanceBadge"