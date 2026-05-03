import UTC_OFFSETS from "@config/utc-offsets"
import { Button } from "@ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu"
import clsx from "clsx"
import { RootState } from "common/store"
import { getTimezone, setTimezone } from "common/store/preferences"
import { Check, Clock } from "lucide-react"
import { memo, useCallback } from "react"
import { useDispatch, useSelector } from "react-redux"

const UtcButton = memo(() => {
  const dispatch = useDispatch()
  const timezone = useSelector((state: RootState) => getTimezone(state))
  const currentOffset = UTC_OFFSETS.find(
    (offset) => offset.label === timezone,
  )

  const timezoneChangeHandler = useCallback(
    (timezoneLabel: string, offset: number) => {
      dispatch(setTimezone({ offset, timezone: timezoneLabel }))
    },
    [dispatch],
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="cursor-pointer"
        >
          <Clock className="h-4 w-4" />
          <span className="text-sm">{currentOffset?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="bg-slate-900 border-gray-600 w-64 max-h-80 overflow-y-auto">
        {UTC_OFFSETS.map((offset) => (
          <DropdownMenuItem
            key={`${offset.label}-${offset.value}`}
            onClick={() =>
              timezoneChangeHandler(offset.label, offset.value)
            }
            className={clsx(
              "cursor-pointer",
              timezone === offset.label && "bg-slate-700",
            )}
          >
            <span className="text-sm flex items-center justify-between w-full">
              {offset.label}
              {timezone === offset.label && (
                <Check className="h-4 w-4 text-green-400" />
              )}
            </span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

UtcButton.displayName = "components.controls.utc-button"

export default UtcButton
