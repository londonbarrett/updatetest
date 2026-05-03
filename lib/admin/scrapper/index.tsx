"use client"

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
import { Popover, PopoverContent, PopoverTrigger } from "@common/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@common/ui/select"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { useState } from "react"
import { cn } from "@common/util/shadcn"
import { getCandles } from "@common/services/alphavantage"

const intervalOptions = [
  "1min",
  "5min",
  "15min",
  "30min",
  "60min",
] as const

const formSchema = z
  .object({
    symbol: z.string().min(1, "Ticker is required"),
    interval: z.enum(intervalOptions, {
      message: "Please select a period",
    }),
    date: z.date({
      message: "Date is required",
    }),
  })

type FormData = z.infer<typeof formSchema>

const Scrapper = () => {
  const [dateOpen, setDateOpen] = useState(false)

  const form = useForm<FormData>({
    defaultValues: {
      symbol: "I:NDX",
      interval: "5min",
      date: new Date("2025-01"),
    },
    resolver: zodResolver(formSchema),
  })

  const submitHandler = async (data: FormData) => {
    // Convert interval to number and format dates for processing
    const processedData = {
      ...data,
      date: data.date.toISOString().split("T")[0], // Convert to YYYY-MM-DD format
    }
    const candles = await getCandles({
      symbol: processedData.symbol,
      interval: processedData.interval,
      date: processedData.date,
    })
    console.log("Candles", candles)
  }
  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4 w-96"
        onSubmit={form.handleSubmit(submitHandler)}
      >

        <FormField
          control={form.control}
          name="symbol"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Symbol</FormLabel>
              <FormControl>
                <Input {...field} />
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
                      className={cn(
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
                <PopoverContent
                  className="w-auto p-0"
                  align="start"
                >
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

        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}

Scrapper.displayName = "lib.admin.scrapper"

export default Scrapper
