import { Button } from "@common/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@common/ui/card"
import { Chart, Collection } from "@types"
import { memo } from "react"
import { ChartsetFormData } from "../chartset-form"
import ChartsetModal from "../chartset-modal"
import Item from "./item"

export type ChartsListProps = {
  collections: Collection[]
  data: Array<Chart>
  defaultValues: ChartsetFormData
  onDelete: (query: string) => void
  onSelect: (data: Chart) => void
  selected?: Chart
}

const ChartsList = memo(
  ({
    collections,
    data = [],
    defaultValues,
    onDelete,
    onSelect,
    selected,
  }: ChartsListProps) => {
    return (
      <Card className="flex-1 gap-0 overflow-y-auto">
        <CardHeader className="items-center">
          <CardTitle className="text-2xl">Chartsets</CardTitle>
          <CardAction>
            <ChartsetModal
              collections={collections}
              charts={data}
              defaultValues={defaultValues}
            >
              <Button
                disabled={data.length < 1}
                size="sm"
                variant="outline"
              >
                Save
              </Button>
            </ChartsetModal>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 p-4 overflow-y-auto">
          {data.map((chart, index) => (
            <Item
              key={chart.query}
              data={chart}
              onDelete={onDelete}
              onSelect={onSelect}
              order={index + 1}
              selected={selected?.query === chart.query}
            />
          ))}
        </CardContent>
      </Card>
    )
  },
)

ChartsList.displayName = "lib.editor.charts-list.index"

export default ChartsList
