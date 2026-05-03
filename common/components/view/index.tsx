import clsx from "clsx"
import { memo, ReactNode } from "react"

export type ViewProps = {
  children: ReactNode
}

export type PaneProps = {
  children: ReactNode
  height?: string
}

export const Panel = memo(({
  children,
  height = "h-full",
}: PaneProps) => {
  return (
    <div className={clsx("flex w-full", height)}>{children}</div>
  )
})

Panel.displayName = "game.components.panel"

export const View = memo(({ children }: ViewProps) => {
  return <div className="flex flex-col w-full h-full">{children}</div>
})

View.displayName = "game.components.view"
