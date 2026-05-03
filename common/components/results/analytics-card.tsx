import { Card } from "@ui/card"
import { MobileTooltip } from "@ui/mobile-tooltip"
import { Info, TrendingDown, TrendingUp } from "lucide-react"
import { memo } from "react"

export type AnalyticsCardProps = {
  badValue?: string
  className?: string
  description?: string
  formula?: string
  goodValue?: string
  interpretation?: string
  size?: "sm" | "md" | "lg"
  subtitle?: string
  title: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  value: string | number
  variant?: "default" | "highlight" | "success" | "warning" | "danger" | "gold"
}

const getVariantStyles = (variant: AnalyticsCardProps["variant"]) => {
  switch (variant) {
    case "gold":
      return "bg-gradient-to-b from-slate-600 to-slate-800 border-none text-yellow-500"
    case "highlight":
      return "bg-gradient-to-b from-yellow-400 to-yellow-800 border-none text-yellow-950"
    case "success":
      // return "bg-gradient-to-b from-green-600 to-green-800 border-none text-gray-800"
      return "bg-gradient-to-b from-slate-600 to-slate-800 border-none text-green-500"
    case "warning":
      return "bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800"
    case "danger":
      return "bg-gradient-to-b from-slate-600 to-slate-800 border-none text-red-500"
    // return "bg-gradient-to-b from-red-400 to-red-800 border-none text-gray-800"
    default:
      return "bg-gradient-to-b from-slate-600 to-slate-800 border-none text-white"
  }
}

const getLabelStyles = (variant: AnalyticsCardProps["variant"]) => {
  switch (variant) {
    case "highlight":
      return "text-yellow-950"
    case "success":
      return "text-foreground"
    case "warning":
      return "text-foreground"
    case "danger":
      return "text-foreground"
    default:
      return "text-foreground"
  }
}

const getSizeStyles = (size: AnalyticsCardProps["size"]) => {
  switch (size) {
    case "sm":
      return "p-3"
    case "lg":
      return "p-6"
    default:
      return "p-4"
  }
}

const getValueSize = (size: AnalyticsCardProps["size"]) => {
  switch (size) {
    case "sm":
      return "text-lg"
    case "lg":
      return "text-3xl"
    default:
      return "text-2xl"
  }
}

const getTrendIcon = (trend: AnalyticsCardProps["trend"]) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="w-4 h-4 text-green-600" />
    case "down":
      return <TrendingDown className="w-4 h-4 text-red-600" />
    default:
      return null
  }
}

export const AnalyticsCard = memo(
  ({
    badValue,
    className = "",
    description,
    formula,
    goodValue,
    interpretation,
    size = "md",
    subtitle,
    title,
    trend,
    trendValue,
    value,
    variant = "default",
  }: AnalyticsCardProps) => {
    const variantStyles = getVariantStyles(variant)
    const labelStyles = getLabelStyles(variant)
    const sizeStyles = getSizeStyles(size)
    const valueSize = getValueSize(size)
    const trendIcon = getTrendIcon(trend)

    const hasEnhancedTooltip =
      description || formula || interpretation || goodValue || badValue

    return (
      <Card
        className={`${sizeStyles} text-center ${variantStyles} ${className} gap-1`}
      >
        <div className="flex items-center justify-center gap-2 select-none">
          {trendIcon}
          <p className={`${valueSize} font-bold`}>
            {typeof value === "number" ? value.toLocaleString() : value}
          </p>
          {trendValue && (
            <span
              className={`text-xs ${trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-muted-foreground"}`}
            >
              {trendValue}
            </span>
          )}
        </div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <h3 className={`text-xs sm:text-sm font-medium ${labelStyles}`}>
            {title}
          </h3>
          {hasEnhancedTooltip && (
            <MobileTooltip
              content={
                <div className="space-y-2">
                  <p className="font-medium text-sm">{title}</p>
                  {description && (
                    <p className="text-xs text-muted-foreground">
                      {description}
                    </p>
                  )}
                  {formula && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Formula:
                      </p>
                      <code className="text-xs bg-muted px-2 py-1 rounded block mt-1">
                        {formula}
                      </code>
                    </div>
                  )}
                  {interpretation && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        Interpretation:
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {interpretation}
                      </p>
                    </div>
                  )}
                  {(goodValue || badValue) && (
                    <div className="flex gap-2 pt-1">
                      {goodValue && (
                        <span className="text-xs text-green-600 font-medium">
                          Good: {goodValue}
                        </span>
                      )}
                      {badValue && (
                        <span className="text-xs text-red-600 font-medium">
                          Poor: {badValue}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              }
              side="top"
              className="max-w-xs p-3"
            >
              <Info
                className={`w-3 h-3 ${labelStyles} hover:text-primary transition-colors`}
              />
            </MobileTooltip>
          )}
        </div>

        {subtitle && (
          <p className={`hidden text-xs ${labelStyles} mt-1`}>
            {subtitle}
          </p>
        )}
      </Card>
    )
  },
)

AnalyticsCard.displayName = "AnalyticsCard"
