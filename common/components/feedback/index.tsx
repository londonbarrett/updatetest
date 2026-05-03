import { Icon } from "@iconify/react"
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@ui/dialog"
import { memo, ReactNode } from "react"
import FeedbackForm from "./feedback-form"

export type FeedbackProps = {
  children?: ReactNode
  onSuccess?: VoidFunction
}

const Feedback = memo(({ children, onSuccess }: FeedbackProps) => {
  return (
    <>
      {children && <DialogTrigger asChild>{children}</DialogTrigger>}
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon icon="mdi:feedback" /> Feedback
          </DialogTitle>
          <DialogDescription>
            Please provide a detailed description of the issue you are
            experiencing.
          </DialogDescription>
        </DialogHeader>
        <FeedbackForm onSuccess={onSuccess} />
      </DialogContent>
    </>
  )
})

Feedback.displayName = "components.feedback"

export default Feedback
