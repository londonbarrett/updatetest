"use client"
// Create a mute button that toggles the mute state of the game

import { Button } from "@ui/button"
import { VolumeOff, Volume2 } from "lucide-react"
import { memo } from "react"
import { useAppDispatch, useAppSelector } from "@store/hooks"
import { toggleSound, getSoundEnabled } from "@store/preferences"

type MuteButtonProps = {
  showLabel?: boolean
}

const MuteButton = memo(({ showLabel = false }: MuteButtonProps) => {
  const dispatch = useAppDispatch()
  const soundEnabled = useAppSelector(getSoundEnabled)

  const handleToggleSound = () => {
    dispatch(toggleSound())
  }

  return (
    <Button
      size={showLabel ? "default" : "icon"}
      variant={showLabel ? "ghost" : "outline"}
      onClick={handleToggleSound}
      title={soundEnabled ? "Mute sound" : "Unmute sound"}
      className={showLabel ? "w-full justify-start" : ""}
    >
      {soundEnabled ? <VolumeOff className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      {showLabel && (
        <span className="ml-2">
          {soundEnabled ? "Mute Sound" : "Unmute Sound"}
        </span>
      )}
    </Button>
  )
})

MuteButton.displayName = "components.controls.mute-button"

export default MuteButton