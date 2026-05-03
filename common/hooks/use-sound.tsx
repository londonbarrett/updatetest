"use client"

import positionClip from "public/media/sounds/position.mp3"
import slClip from "public/media/sounds/sl.mp3"
import tpClip from "public/media/sounds/tp.mp3"
import targetAlertClip from "public/media/sounds/target-alert.mp3"
import { useCallback, useRef, useEffect } from "react"
import { useAppSelector } from "@store/hooks"
import { getSoundEnabled } from "@store/preferences"

// TODO: is this necessary?
const audioMock = { play: () => null }

const sounds = {
  position: typeof document === "undefined" ? audioMock : new Audio(positionClip),
  sl: typeof document === "undefined" ? audioMock : new Audio(slClip),
  tp: typeof document === "undefined" ? audioMock : new Audio(tpClip),
  targetAlert: typeof document === "undefined" ? audioMock : new Audio(targetAlertClip),
}

// TODO: Check if reference is necessary
export const useSound = () => {
  const soundEnabled = useAppSelector(getSoundEnabled)
  const soundEnabledRef = useRef(soundEnabled)

  // Keep the ref updated with the latest value
  useEffect(() => {
    soundEnabledRef.current = soundEnabled
  }, [soundEnabled])

  return useCallback((clip: 'position' | "sl" | "tp" | "targetAlert") => {
    if (soundEnabledRef.current) {
      sounds[clip].play()
    }
  }, [])
}