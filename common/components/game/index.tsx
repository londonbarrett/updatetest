"use client"

import Controls from "@components/controls"
import { Results } from "@components/results"
import { useGame } from "@hooks/use-game"
import { useAppSelector } from "@store/hooks"
import {
  getChartIndex,
  getCurrentChart,
  getGameStatus,
} from "@store/selectors/game-session"
import { ChartSet } from "@types"
import PriceChart from "../price-chart"
import RSIChart from "../rsi-chart"
import { Panel, View } from "../view"
import Intro from "./intro"
import TimeAxis from "../charts/time-axis"

export type GameProps = {
  data: ChartSet
}

export default function Game({ data: game }: GameProps) {
  const { resume } = useGame(game)
  const status = useAppSelector(getGameStatus)
  const chartIndex = useAppSelector(getChartIndex)
  const currentChart = useAppSelector(getCurrentChart)

  return status === "FINISHED" ? (
    <Results />
  ) : chartIndex === -1 ? (
    <Intro />
  ) : (
    <section className="flex flex-col items-center w-dvw h-dvh">
      <View>
        <Panel>
          <PriceChart chart={currentChart} />
        </Panel>
        <Panel height="h-60">
          <RSIChart data={game.charts[chartIndex].data} />
        </Panel>
        <Panel height="h-6">
          <TimeAxis />
        </Panel>
      </View>
      <Controls onResume={resume} />
    </section>
  )
}
