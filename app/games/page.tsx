import { auth } from "@auth/config"
import { getUserChartSets } from "@common/actions/chartsets"
import Dashboard from "@components/dashboard"
import { ChartSetInfo } from "@types"
import config from "@config/general"

export const dynamic = 'force-dynamic'

export default async function Page() {
  const session = await auth()
  const userId = session?.user?.id
  const data = await getUserChartSets(config.collection, userId)
  return data && <Dashboard data={data as ChartSetInfo[]} />
}
