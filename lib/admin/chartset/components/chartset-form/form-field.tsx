import { memo } from "react"

type FormFieldProps = {
  children: React.ReactNode
}

const FormField = memo(({ children }: FormFieldProps) => (
  <div className="flex flex-1 flex-col gap-2">
    {children}
  </div>
))

FormField.displayName = "components.chartset.chartset-form.form-field"

export default FormField