import { useAppSelector } from "@store/hooks"
import {
  getHeight,
  getMaxValue,
  getMinValue,
} from "@store/selectors/chart-display"
import { createContext, use, useCallback } from "react"

export const ChartContext = createContext<{
  chartRef: SVGSVGElement | null
  id: string
}>({ chartRef: null, id: "" })

export const useChart = () => {
  const { chartRef, id } = use(ChartContext)
  const height = useAppSelector((state) => getHeight(state, id))
  const maxValue = useAppSelector((state) => getMaxValue(state, id))
  const minValue = useAppSelector((state) => getMinValue(state, id))

  // TODO: Find better naming for helper functions
  const getValueAt = useCallback(
    (y: number) => {
      const value =
        (Math.abs(y - height) / height) * (maxValue - minValue) +
        minValue
      return value
    },
    [height, maxValue, minValue],
  )

  const getXPosition = useCallback(
    (clientX: number) =>
      clientX - Math.floor(chartRef?.getBoundingClientRect().left || 0),
    [chartRef],
  )

  const getYCoord = useCallback(
    (value: number) =>
      ((value - minValue) / (maxValue - minValue)) * height - height,
    [height, maxValue, minValue],
  )

  const getAbsYCoord = useCallback(
    (value: number) =>
      Math.abs(
        ((value - minValue) / (maxValue - minValue)) * height - height,
      ),
    [height, maxValue, minValue],
  )

  const getYPosition = useCallback(
    (clientY: number) =>
      clientY - Math.floor(chartRef?.getBoundingClientRect().top || 0),
    [chartRef],
  )

  return {
    getValueAt,
    getXPosition,
    getAbsYCoord,
    getYCoord,
    getYPosition,
  }
}
