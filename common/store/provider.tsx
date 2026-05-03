"use client"
import { useRef } from "react"
import { Provider } from "react-redux"
import { AppStore, makeStore, RootState } from "."

export default function StoreProvider({
  children,
  initialState,
}: {
  children: React.ReactNode
  initialState?: RootState
}) {
  const storeRef = useRef<AppStore | null>(null)
  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore(initialState)
  }

  return <Provider store={storeRef.current}>{children}</Provider>
}
