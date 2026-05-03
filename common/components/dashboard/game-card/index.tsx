import { DifficultyBadge } from "@components/difficulty-badge"
import Link from "@components/link"
import { Badge } from "@ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/card"
import { Play } from "lucide-react"
import { memo } from "react"
import { ChartSetInfo } from "types"
import Performance from "./performance"
import { getIntervalName } from "common/util/format"
import useSession from "@hooks/use-session"
import { Separator } from "@ui/separator"

export type GameCardProps = {
  data: ChartSetInfo
}

export const GameCard = memo(({ data }: GameCardProps) => {
  const { isAdmin } = useSession()
  return (
    <Card
      className="bg-midnight-950 border-1 border-slate-400 text-foreground"
      key={data.id}
    >
      <CardHeader>
        <CardTitle className="text-xl font-bold leading-tight">
          <div className="flex items-start justify-between">
            {data.title}
            <DifficultyBadge
              size="md"
              value={data.difficulty}
            />
          </div>
        </CardTitle>

        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium">{data.category}</span>
          <span>•</span>
          <span>{data.totalCharts} charts</span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        {data.totalScore !== undefined ? (
          <Performance data={data} />
        ) : (
          <Separator className="bg-slate-400" />
        )}
        <div className="space-y-3">
          <div>
            <span className="text-sm">Symbols:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {data.symbols.map((symbol, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs"
                >
                  {symbol}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <span className="text-sm">Intervals:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {data.intervals.map((interval, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-xs"
                >
                  {getIntervalName(interval)}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="gap-4">
        {/* <Button variant="secondary">
        <Swords />
        Challenge
      </Button> */}
        {isAdmin() && (
          <Link
            href={`/admin/chartset/${data.id}`}
            target="_blank"
            variant="secondary"
          >
            Edit
          </Link>
        )}
        <Link
          className="flex-1"
          href={`/games/${data.id}`}
          icon={<Play />}
          variant="default"
        >
          {data.totalScore ? "Play Again" : "Start Game"}
        </Link>
      </CardFooter>
    </Card>
  )
})

GameCard.displayName = "GameCard"
