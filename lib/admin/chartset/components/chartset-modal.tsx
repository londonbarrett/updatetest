"use client"

import { Icon } from "@iconify/react"
import { Collection, Chart } from "@types"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/dialog"
import { memo, useCallback, useState } from "react"
import ChartsetForm, { ChartsetFormData } from "./chartset-form"

type ChartsetModalProps = {
  children: React.ReactNode
  defaultValues: ChartsetFormData
  collections: Collection[]
  charts: Chart[]
}

const ChartsetModal = memo(
  ({ children, defaultValues, collections, charts }: ChartsetModalProps) => {
    const [open, setOpen] = useState(false)

    const handleSuccess = useCallback((message: string) => {
      console.log('Success:', message)
      // Close modal after a brief delay to show success message
      setTimeout(() => {
        setOpen(false)
      }, 1500)
    }, [])

    const handleError = useCallback((error: string) => {
      console.error('Error:', error)
    }, [])
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{children}</DialogTrigger>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Icon
                icon="majesticons:save-line"
                width="24"
                height="24"
              />
              {defaultValues?.id ? 'Update Chartset' : 'Create Chartset'}
            </DialogTitle>
          </DialogHeader>
          <ChartsetForm
            defaultValues={defaultValues}
            collections={collections}
            charts={charts}
            onSuccess={handleSuccess}
            onError={handleError}
          />
        </DialogContent>
      </Dialog>
    )
  },
)

ChartsetModal.displayName = "components.chartset-modal"

export default ChartsetModal
