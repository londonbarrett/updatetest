import { submitChartsetForm } from "@common/actions/chartsets"
import { DialogFooter } from "@common/ui/dialog"
import { Input } from "@common/ui/input"
import { Label } from "@common/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@common/ui/select"
import { Switch } from "@common/ui/switch"
import { Chart, ChartSetDifficulty, Collection } from "@types"
import { memo, useActionState, useEffect } from "react"
import FormField from "./form-field"
import SubmitButton from "./submit-button"

// Type definitions for server action responses
type ServerActionState =
  | { success: boolean; message: string; data: { id: string } }
  | {
    success: boolean
    error: string
    fieldErrors?: Record<string, string[]>
  }
  | null

const gameTypeOptions = [
  { label: "Patterns", value: "PATTERNS" },
  { label: "Targets", value: "TARGETS" },
  { label: "Up and Down", value: "UP_AND_DOWN" },
]

const categoryOptions = [
  { label: "Indices", value: "INDICES" },
  { label: "Stocks", value: "STOCKS" },
  { label: "Forex", value: "FOREX" },
  { label: "Crypto", value: "CRYPTO" },
  { label: "Commodities", value: "COMMODITIES" },
  { label: "Other", value: "OTHER" },
  { label: "Mixed", value: "MIXED" },
]

export type ChartsetFormData = {
  id?: string
  title: string
  category: string
  collectionId: string
  difficulty: ChartSetDifficulty
  type: string
  enabled: boolean
  symbols: string[]
  intervals: string[]
  totalCharts: number
}

export type ChartsetFormProps = {
  defaultValues?: ChartsetFormData
  collections: Collection[]
  charts: Chart[]
  onSuccess?: (message: string) => void
  onError?: (error: string) => void
}

const ChartsetForm = memo(
  ({
    defaultValues,
    collections,
    charts,
    onSuccess,
    onError,
  }: ChartsetFormProps) => {
    const [state, formAction] = useActionState<
      ServerActionState,
      FormData
    >(submitChartsetForm, null)

    // Handle success/error callbacks when state changes
    useEffect(() => {
      if (state?.success && onSuccess && "message" in state) {
        onSuccess(state.message || "Operation completed successfully")
      }
      if (state?.success === false && onError && "error" in state) {
        onError(state.error || "An error occurred")
      }
    }, [state, onSuccess, onError])

    return (
      <form
        className="flex flex-col gap-4"
        action={formAction}
      >
        {/* Hidden inputs for data not in visible form fields */}
        <input
          type="hidden"
          name="charts"
          value={JSON.stringify(charts)}
        />
        {defaultValues?.id && (
          <input
            type="hidden"
            name="id"
            value={defaultValues.id}
          />
        )}

        <FormField>
          <Label htmlFor="id">ID</Label>
          <Input
            id="id"
            name="id"
            value={defaultValues?.id || ""}
            disabled
          />
        </FormField>

        <FormField>
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            name="title"
            defaultValue={defaultValues?.title || ""}
            required
            minLength={3}
          />
        </FormField>

        <div className="flex gap-4">
          <FormField>
            <Label htmlFor="collectionId">Collection</Label>
            <Select
              name="collectionId"
              defaultValue={defaultValues?.collectionId || ""}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a collection" />
              </SelectTrigger>
              <SelectContent>
                {collections.map((collection) => (
                  <SelectItem
                    key={collection.id}
                    value={collection.id}
                  >
                    {collection.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>

          <FormField>
            <Label htmlFor="category">Category</Label>
            <Select
              name="category"
              defaultValue={defaultValues?.category || ""}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>

          <FormField>
            <Label htmlFor="type">Type</Label>
            <Select
              name="type"
              defaultValue={defaultValues?.type || ""}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a game type" />
              </SelectTrigger>
              <SelectContent>
                {gameTypeOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
        </div>

        <FormField>
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select
            name="difficulty"
            defaultValue={defaultValues?.difficulty || "EASY"}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="EASY">Easy</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="HARD">Hard</SelectItem>
            </SelectContent>
          </Select>
        </FormField>

        <div className="flex gap-4">
          <FormField>
            <Label htmlFor="totalCharts">Total Charts</Label>
            <Input
              id="totalCharts"
              name="totalCharts"
              value={defaultValues?.totalCharts || charts.length}
              disabled
            />
          </FormField>
          <FormField>
            <Label htmlFor="symbols">Symbols</Label>
            <Input
              id="symbols"
              name="symbols"
              value={defaultValues?.symbols?.join(", ") || ""}
              disabled
            />
          </FormField>
          <FormField>
            <Label htmlFor="intervals">Intervals</Label>
            <Input
              id="intervals"
              name="intervals"
              value={defaultValues?.intervals?.join(", ") || ""}
              disabled
            />
          </FormField>
        </div>

        <div className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
          <Label htmlFor="enabled">Enabled</Label>
          <Switch
            id="enabled"
            name="enabled"
            defaultChecked={defaultValues?.enabled ?? true}
          />
        </div>

        {state && (
          <div className="space-y-2">
            {state.success && "message" in state ? (
              <div className="text-sm text-green-600">
                {state.message}
              </div>
            ) : !state.success && "error" in state ? (
              <div className="text-sm text-red-600">{state.error}</div>
            ) : null}
            {!state.success &&
              "fieldErrors" in state &&
              state.fieldErrors && (
                <div className="space-y-1">
                  {Object.entries(state.fieldErrors).map(
                    ([field, errors]) => (
                      <div
                        key={field}
                        className="text-sm text-red-600"
                      >
                        {field}: {errors.join(", ")}
                      </div>
                    ),
                  )}
                </div>
              )}
          </div>
        )}

        <DialogFooter>
          <SubmitButton
            label={defaultValues?.id ? "Update" : "Create"}
          />
        </DialogFooter>
      </form>
    )
  },
)

ChartsetForm.displayName = "lib.admin.editor.components.chartset-form"

export default ChartsetForm
