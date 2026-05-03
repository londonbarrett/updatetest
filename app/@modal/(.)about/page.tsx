"use client"

import About from "@components/about"
import { Icon } from "@iconify/react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { useRouter } from "next/navigation"
import { memo } from "react"

const AboutModal = memo(() => {
  const router = useRouter()

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.back()
    }
  }

  const handleStart = () => {
    router.back()
    router.push("/games")
  }

  return (
    <Dialog
      open
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon
              icon="mdi:information-outline"
              className="h-5 w-5"
            />
            Wellcome To Games Of Trades
          </DialogTitle>
          <DialogDescription>
            The ultimate trading game!
          </DialogDescription>
        </DialogHeader>
        <About onStart={handleStart} />
      </DialogContent>
    </Dialog >
  )
})

AboutModal.displayName = "components.about-modal"

export default AboutModal
