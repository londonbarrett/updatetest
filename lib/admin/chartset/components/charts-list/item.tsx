import { Button } from "@common/ui/button"
import { Chart } from "@types"
import clsx from "clsx"
import { Trash2 } from "lucide-react"
import { memo } from "react"

export type ItemProps = {
  data: Chart
  onDelete: (query: string) => void
  onSelect: (data: Chart) => void
  order: number
  selected: boolean
}

const Item = memo(
  ({ data, onDelete, selected, onSelect, order }: ItemProps) => {
    return (
      <div
        className={clsx(
          "flex gap-2 items-center p-4 rounded-md justify-between",
          selected && "bg-slate-800",
        )}
        onClick={() => onSelect(data)}
      >
        <div className="flex flex-col gap-2 select-none">
          <span className="text-sm font-bold flex items-center gap-2">
            <span className="flex items-center justify-center text-2xs border rounded-full size-6">
              {order}
            </span>
            {`${data.symbol} - ${data.interval}`}
          </span>
          <span className="text-sm">{`${data.date} ${data.hour}:${data.minute} - ${data.count} candles`}</span>
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => onDelete(data.query)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    )
  },
)

Item.displayName = "lib.editor.charts-list.item"

export default Item
