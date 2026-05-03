import { useAppDispatch, useAppSelector } from "@common/store/hooks"
import {
  getFullScreen,
  toggleFullScreen,
} from "@common/store/preferences"
import { Button } from "@ui/button"
import { Fullscreen as FullScreenIcon } from "lucide-react"
import { memo, useCallback, useEffect } from "react"

type FullscreenButtonProps = {
  showLabel?: boolean
}

const FullscreenButton = memo(({ showLabel = false }: FullscreenButtonProps) => {
  const dispatch = useAppDispatch()
  const fullScreen = useAppSelector(getFullScreen)
  const clickHandler = useCallback(
    () => dispatch(toggleFullScreen()),
    [dispatch],
  )

  useEffect(() => {
    if (typeof window !== "undefined" && document) {
      if (fullScreen) {
        document.documentElement.requestFullscreen().catch(() => {
          // Silently handle fullscreen request errors
        })
      } else {
        document.exitFullscreen().catch(() => {
          // Silently handle fullscreen exit errors
        })
      }
    }
  }, [fullScreen])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFullScreen = !!document.fullscreenElement
      if (isFullScreen !== fullScreen) {
        dispatch(toggleFullScreen())
      }
    }

    if (typeof window !== "undefined" && document) {
      document.addEventListener(
        "fullscreenchange",
        handleFullscreenChange,
      )
      return () => {
        document.removeEventListener(
          "fullscreenchange",
          handleFullscreenChange,
        )
      }
    }
  }, [fullScreen, dispatch])

  return (
    <Button
      onClick={clickHandler}
      size={showLabel ? "default" : "icon"}
      variant={showLabel ? "ghost" : "outline"}
      className={showLabel ? "w-full justify-start" : ""}
    >
      <FullScreenIcon className="h-4 w-4" />
      {showLabel && (
        <span className="ml-2">
          {fullScreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        </span>
      )}
    </Button>
  )
})

FullscreenButton.displayName = "components.controls.fullscreen-button"

export default FullscreenButton