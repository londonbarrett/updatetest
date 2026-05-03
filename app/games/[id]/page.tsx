import { getChartsetById } from "@common/actions/chartsets"
import Game from "@components/game"
import { TooltipProvider } from "@ui/tooltip"

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // TODO: Handle 404
  const { id } = await params
  const data = await getChartsetById(id)

  return data && (
    <TooltipProvider>
      <Game data={data} />
    </TooltipProvider>
  )
}
