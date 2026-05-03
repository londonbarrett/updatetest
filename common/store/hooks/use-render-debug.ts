import { useEffect, useRef } from "react"

export function useRenderDebug(componentName: string) {
  const renderCountRef = useRef(0)
  renderCountRef.current += 1

  if (
    process.env.NODE_ENV !== "production" &&
    typeof window !== "undefined"
  ) {
    // eslint-disable-next-line no-console
    console.log(`render:${componentName}`, renderCountRef.current)
  }

  useEffect(() => {
    console.log(`render:${componentName}`, renderCountRef.current)
  })
}
