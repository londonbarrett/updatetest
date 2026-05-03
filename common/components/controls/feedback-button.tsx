import Feedback from "@components/feedback"
import { Icon } from "@iconify/react/dist/iconify.js"
import { Button } from "@ui/button"
import { Dialog } from "@ui/dialog"
import { memo, useState } from "react"

type FeedbackButtonProps = {
  showLabel?: boolean
}

const FeedbackButton = memo(({ showLabel = false }: FeedbackButtonProps) => {
  const [dialogOpen, setDialogOpen] = useState(false)
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <Feedback onSuccess={() => setDialogOpen(false)}>
        <Button
          className={showLabel ? "w-full justify-start" : ""}
          size={showLabel ? "default" : "icon"}
          title="Feedback"
          variant={showLabel ? "ghost" : "outline"}
        >
          <Icon icon="mdi:feedback-outline" className="h-4 w-4" />
          {showLabel && (
            <span className="ml-2">Feedback</span>
          )}
        </Button>
      </Feedback>
    </Dialog>
  )
})

FeedbackButton.displayName = "components.controls.feedback-button"

export default FeedbackButton
