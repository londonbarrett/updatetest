import { Button } from "@common/ui/button"
import { Calendar } from "@common/ui/calendar"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@common/ui/form"
import { Input } from "@common/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@common/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@common/ui/select"
import { zodResolver } from "@hookform/resolvers/zod"
import clsx from "clsx"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { memo, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const intervalOptions = ["1", "5", "15", "60", "240"]

const countOptions = ["50", "100", "200"]

const symbolOptions = [
  "AAPL",
  "BTCUSD",
  "DJI",
  "ETHUSD",
  "EURUSD",
  "GBPUSD",
  "GOLD",
  "GOOG",
  "META",
  "MSFT",
  "NAS100",
  "NVDA",
  "SPX",
  "TSLA",
  "USDJPY",
  "USOIL",
]

export const formSchema = z.object({
  symbol: z.string().min(1, "Ticker is required"),
  interval: z.enum(intervalOptions, {
    message: "Please select a period",
  }),
  date: z.date({
    message: "Date is required",
  }),
  hour: z.string().min(1, "Hour is required"),
  minute: z.string().min(1, "Minute is required"),
  count: z.enum(countOptions, {
    message: "Please select a candle amount",
  }),
})

export type FormData = z.infer<typeof formSchema>

export type FilterFormProps = {
  defaultValues?: FormData
  enabled: boolean
  onChange: (data: FormData) => void
  onSubmit: (data: FormData) => void
}

const FilterForm = memo(
  ({ defaultValues, enabled, onChange, onSubmit }: FilterFormProps) => {
    const [dateOpen, setDateOpen] = useState(false)
    const form = useForm<FormData>({
      defaultValues,
      resolver: zodResolver(formSchema),
    })

    // Watch form values and trigger onChange when valid
    useEffect(() => {
      const subscription = form.watch(() => {
        // Trigger onChange only if form is valid
        form.handleSubmit(onChange)()
      })
      return () => subscription.unsubscribe()
    }, [form, onChange])

    return (
      <Form {...form}>
        <form
          className="flex flex-col gap-4 w-full"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="symbol"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Symbol</FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a symbol" />
                    </SelectTrigger>
                    <SelectContent>
                      {symbolOptions.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                        >
                          {option.charAt(0).toUpperCase() +
                            option.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="interval"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Interval</FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a interval" />
                    </SelectTrigger>
                    <SelectContent>
                      {intervalOptions.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                        >
                          {option.charAt(0).toUpperCase() +
                            option.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="count"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Count</FormLabel>
                <FormControl>
                  <Select
                    {...field}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a count" />
                    </SelectTrigger>
                    <SelectContent>
                      {countOptions.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                        >
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>Date</FormLabel>
                <Popover
                  open={dateOpen}
                  onOpenChange={setDateOpen}
                >
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={clsx(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground",
                        )}
                      >
                        {field.value ? (
                          format(field.value, "yyyy-MM-dd")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date)
                        setDateOpen(false)
                      }}
                      disabled={(date) => date > new Date()}
                      captionLayout="dropdown"
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex gap-4">
            <FormField
              control={form.control}
              name="hour"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Hour</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="23"
                      placeholder="00"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="minute"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormLabel>Minute</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="59"
                      placeholder="00"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={!enabled}>Add</Button>
        </form>
      </Form>
    )
  },
)

FilterForm.displayName = "lib.admin.chartset.components.filter"

export default FilterForm
