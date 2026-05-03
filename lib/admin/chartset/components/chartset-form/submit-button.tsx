import { memo } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@common/ui/button"
import { Loader } from "lucide-react"

export type SubmitButtonProps = {
  label: string
}

const SubmitButton = memo(({ label }: SubmitButtonProps) => {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
    >
      {pending ? (
        <>
          <Loader className="animate-spin" />
          Saving...
        </>
      ) : (
        label
      )}
    </Button>
  )
})

SubmitButton.displayName =
  "components.chartset.chartset-form.submit-button"

export default SubmitButton