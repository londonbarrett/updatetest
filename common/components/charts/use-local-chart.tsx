import { Candle, Dimensions, MouseCoords } from "@types"
import * as d3 from "d3"
import {
  createContext,
  Dispatch,
  ReactNode,
  use,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react"

export type ChartAction<T> = {
  type:
  | "setMouseCoords"
  | "setDimensions"
  | "setMaxValue"
  | "setMinValue"
  | "setCandleWidth"
  | "setColumnWidth"
  payload: T
}

export type ChartDimensions = {
  candleWidth: number
  columnWidth: number
  height: number
  maxValue: number
  minValue: number
  width: number
}

export type ChartState = ChartDimensions & {
  mouseCoords: MouseCoords
}

const initialState = {
  candleWidth: 0,
  columnWidth: 0,
  height: 0,
  maxValue: 0,
  minValue: 0,
  width: 0,
  mouseCoords: { candle: undefined, index: 0, x: 0, y: 0 },
}

const reducer = (state: ChartState, action: ChartAction<number | Dimensions | MouseCoords>) => {
  switch (action.type) {
    case "setCandleWidth":
      return { ...state, candleWidth: action.payload as number }
    case "setColumnWidth":
      return { ...state, columnWidth: action.payload as number }
    case "setDimensions":
      return {
        ...state,
        height: (action.payload as Dimensions).height,
        width: (action.payload as Dimensions).width,
      }
    case "setMouseCoords":
      return { ...state, mouseCoords: action.payload as MouseCoords }
    case "setMaxValue":
      return { ...state, maxValue: action.payload as number }
    case "setMinValue":
      return { ...state, minValue: action.payload as number }
    default:
      return state
  }
}

const ChartContext = createContext<{
  state: ChartState
  dispatch: Dispatch<ChartAction<number | Dimensions | MouseCoords>>
}>({ state: initialState, dispatch: () => null })

const ChartDimensionsContext = createContext<ChartDimensions>({
  candleWidth: 0,
  columnWidth: 0,
  height: 0,
  maxValue: 0,
  minValue: 0,
  width: 0,
})

// Main chart hook - provides full chart state and actions
export const useLocalChart = () => {
  const { state, dispatch } = use(ChartContext)

  const getAbsYCoord = useCallback((value: number) =>
    state.maxValue === state.minValue
      ? 0
      : Math.abs(
        ((value - state.minValue) /
          (state.maxValue - state.minValue)) *
        state.height -
        state.height,
      ),
    [state.maxValue, state.minValue, state.height],
  )

  // Action creators
  const setMouseCoords = useCallback((mouseCoords: MouseCoords) => {
    dispatch({ type: "setMouseCoords", payload: mouseCoords })
  }, [dispatch])

  const setDimensions = useCallback((dimensions: Dimensions) => {
    dispatch({ type: "setDimensions", payload: dimensions })
  }, [dispatch])

  const setCandleWidth = useCallback((candleWidth: number) => {
    dispatch({ type: "setCandleWidth", payload: candleWidth })
  }, [dispatch])

  const setColumnWidth = useCallback((columnWidth: number) => {
    dispatch({ type: "setColumnWidth", payload: columnWidth })
  }, [dispatch])

  const setMaxValue = useCallback((maxValue: number) => {
    dispatch({ type: "setMaxValue", payload: maxValue })
  }, [dispatch])

  const setMinValue = useCallback((minValue: number) => {
    dispatch({ type: "setMinValue", payload: minValue })
  }, [dispatch])

  return {
    // State
    candleWidth: state.candleWidth,
    columnWidth: state.columnWidth,
    height: state.height,
    maxValue: state.maxValue,
    minValue: state.minValue,
    mouseCoords: state.mouseCoords,
    width: state.width,
    // Computed values
    getAbsYCoord,
    // Actions
    setCandleWidth,
    setColumnWidth,
    setDimensions,
    setMaxValue,
    setMinValue,
    setMouseCoords,
  }
}

// Optimized hook for candle components - only returns dimensions to prevent re-renders
export const useChartDimensions = () => {
  const dimensions = use(ChartDimensionsContext)

  const getAbsYCoord = useCallback((value: number) =>
    dimensions.maxValue === dimensions.minValue
      ? 0
      : Math.abs(
        ((value - dimensions.minValue) / (dimensions.maxValue - dimensions.minValue)) * dimensions.height - dimensions.height,
      ), [dimensions.maxValue, dimensions.minValue, dimensions.height])

  return {
    ...dimensions,
    getAbsYCoord,
  }
}

export type ValueExtractor = (candle: Candle) => number[]

export type ChartProviderProps = {
  children: ReactNode
  data: Candle[]
  valueExtractor?: ValueExtractor
  valueAxisWidth?: number
}

export const ChartProvider = ({ children, data, valueExtractor, valueAxisWidth = 0 }: ChartProviderProps) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  // Memoize dimensions to prevent unnecessary re-renders of candle components
  const dimensions = useMemo(() => ({
    candleWidth: state.candleWidth,
    columnWidth: state.columnWidth,
    height: state.height,
    width: state.width,
    maxValue: state.maxValue,
    minValue: state.minValue,
  }), [
    state.candleWidth,
    state.columnWidth,
    state.height,
    state.width,
    state.maxValue,
    state.minValue,
  ])

  useEffect(() => {
    const getCandleWidth = data.length
      ? ((dimensions.width - valueAxisWidth) / data.length) * 0.7
      : 0

    const getColumnWidth = data.length
      ? (dimensions.width - valueAxisWidth) / data.length
      : 0
    dispatch({ type: "setCandleWidth", payload: getCandleWidth })
    dispatch({ type: "setColumnWidth", payload: getColumnWidth })

    // Calculate min/max using custom value extractor or default price-based extraction
    const allValues = data.flatMap((bar) => {
      if (valueExtractor) {
        return valueExtractor(bar)
      }
      // Default: price-based values including EMA
      const values = [bar.high, bar.low]
      if (bar.EMA_200 && !isNaN(bar.EMA_200) && bar.EMA_200 !== 0) {
        values.push(bar.EMA_200)
      }
      return values
    })

    dispatch({ type: "setMaxValue", payload: Number(d3.max(allValues)) * 1.0001 })
    dispatch({ type: "setMinValue", payload: Number(d3.min(allValues)) * 0.9999 })
  }, [
    data,
    dimensions.width,
    dispatch,
    valueExtractor,
  ])

  return (
    <ChartContext value={{ state, dispatch }}>
      <ChartDimensionsContext value={dimensions}>
        {children}
      </ChartDimensionsContext>
    </ChartContext>
  )
}
