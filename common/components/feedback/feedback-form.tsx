import { Textarea } from "@common/ui/textarea"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@ui/form"
import { Input } from "@common/ui/input"
import { memo, useCallback, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@common/ui/button"
import { DialogFooter } from "@common/ui/dialog"
import { sendFeedback } from "@common/actions/feedback"
import { Icon } from "@iconify/react/dist/iconify.js"

const formSchema = z.object({
  subject: z.string().min(3, {
    message: "Subject must be at least 3 characters.",
  }),
  message: z.string().min(15, {
    message: "Message must be at least 15 characters.",
  }),
})

type FeedbackFormProps = {
  onSuccess?: () => void
}

const FeedbackForm = memo(({ onSuccess }: FeedbackFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: "",
      message: "",
    },
  })

  const submitHandler = useCallback(async (data: z.infer<typeof formSchema>) => {
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      const result = await sendFeedback(data)
      setSubmitMessage(result.message)

      if (result.success) {
        form.reset()
        onSuccess?.()
      }
    } catch (error) {
      setSubmitMessage("An unexpected error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }, [form, onSuccess])

  return (
    <Form {...form}>
      <form className="flex flex-col gap-4" onSubmit={form.handleSubmit(submitHandler)}>
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="subject">Subject</FormLabel>
              <FormControl>
                <Input
                  autoComplete="off"
                  id="subject"
                  {...field}
                />
              </FormControl>
              <FormDescription />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor="message">Message</FormLabel>
              <FormControl>
                <Textarea
                  autoComplete="off"
                  id="message"
                  {...field}
                />
              </FormControl>
              <FormDescription />
              <FormMessage />
            </FormItem>
          )}
        />
        {submitMessage && (
          <div className={`text-sm ${submitMessage.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
            {submitMessage}
          </div>
        )}
        <DialogFooter>
          <Button type="submit" disabled={isSubmitting}>
            <Icon icon="mdi:send-variant" width="24" height="24" />
            {isSubmitting ? "Sending..." : "Submit"}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  )
})

FeedbackForm.displayName = "components.feedback.feedback-form"

export default FeedbackForm
