import { memo, SVGProps, useEffect, useRef } from "react"
import { useLocalChart } from "./use-local-chart"

export const SVG = memo((props: SVGProps<SVGSVGElement>) => {
  const containerRef = useRef<SVGSVGElement>(null)
  const { setDimensions } = useLocalChart()

  useEffect(() => {
    const container = containerRef.current
    const observer = new ResizeObserver((entries) => {
      setDimensions({
        height: entries[0].contentRect.height,
        width: entries[0].contentRect.width,
      })
    })

    if (container) {
      observer.observe(container)
    }

    return () => {
      if (container) {
        observer.unobserve(container)
      }
    }
  }, [setDimensions])
  return <svg ref={containerRef} {...props} />
})

SVG.displayName = "components.chart.svg"

export default SVG
