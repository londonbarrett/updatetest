import { memo } from "react"

export type MetricsSectionProps = {
  title: string
  description?: string
  children: React.ReactNode
}

export const MetricsSection = memo(({
  title,
  description,
  children,
}: MetricsSectionProps) => {

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-md xs:text-lg font-semibold text-foreground">{title}</h3>
        {description && (
          <p className="hidden xs:block text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
})

MetricsSection.displayName = "MetricsSection"