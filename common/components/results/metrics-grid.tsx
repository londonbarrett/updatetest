import { memo } from "react"

export type MetricsGridProps = {
  children: React.ReactNode
}

export const MetricsGrid = memo(({
  children,
}: MetricsGridProps) => {
  return (
    <div className="grid grid-cols-2 gap-2 xs:gap-4">
      {children}
    </div>
  )
})

MetricsGrid.displayName = "MetricsGrid"