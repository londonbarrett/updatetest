"use client"

import Navigation from "@components/navigation"
import { ChartSetInfo } from "@types"
import { getGuestGames } from "@util/local-storage"
import { useSession } from "next-auth/react"
import { memo, useEffect, useState } from "react"
import { GameCard } from "./game-card"

const Dashboard = memo(({ data }: { data: ChartSetInfo[] }) => {
  const { data: session, status } = useSession()
  const [mergedData, setMergedData] = useState<ChartSetInfo[]>(data)

  useEffect(() => {
    // Only process data when session status is determined
    if (status === "loading") {
      // Don't update data while session is loading
      return
    }

    if (status === "unauthenticated") {
      // Guest user - merge localStorage data with server data
      const guestGames = getGuestGames()

      const merged = data.map((game) => {
        const guestGame = guestGames.find((g) => g.gameId === game.id)
        if (guestGame) {
          return {
            ...game,
            totalScore: guestGame.score,
            performanceGrade: guestGame.performanceGrade,
            totalTime: guestGame.totalTime,
            completedAt: guestGame.completedAt,
            scores: guestGame.scores, // Include raw scores for analytics calculation
          }
        }
        return game
      })

      setMergedData(merged)
    } else if (status === "authenticated") {
      // Authenticated user - only use server data, ignore any guest data
      setMergedData(data)
    }
  }, [session, data, status])

  const notPlayedGames = mergedData.filter(
    (game) => game.totalScore === undefined,
  )
  const playedGames = mergedData.filter(
    (game) => game.totalScore !== undefined,
  )

  // Helper function to insert ads every 4 items
  const insertAdsEveryFour = (items: ChartSetInfo[]) => {
    const result = []
    for (let i = 0; i < items.length; i++) {
      result.push(items[i])
      if ((i + 1) % 3 === 0 && i < items.length - 1) {
        result.push({ id: `ad-${i}`, type: "ad" } as any)
      }
    }
    return result
  }

  const notPlayedGamesWithAds = insertAdsEveryFour(notPlayedGames)
  const playedGamesWithAds = insertAdsEveryFour(playedGames)

  return (
    <Navigation>
      {notPlayedGames.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
            New Available Games
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({notPlayedGames.length} games)
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {notPlayedGamesWithAds.map((item, index) =>
              item.type === "ad" ? null : (
                <GameCard
                  data={item}
                  key={item.id}
                />
              ),
            )}
          </div>
        </div>
      )}

      {playedGames.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <span className="w-2 h-8 bg-green-500 rounded-full"></span>
            Play Again
            <span className="text-sm font-normal text-gray-500 ml-2">
              ({playedGames.length} games)
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {playedGamesWithAds.map((item, index) =>
              item.type === "ad" ? null : (
                <GameCard
                  data={item}
                  key={item.id}
                />
              ),
            )}
          </div>
        </div>
      )}

      {data.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">
            No games available at the moment.
          </div>
        </div>
      )}
    </Navigation>
  )
})

Dashboard.displayName = "common.components.dashboard"

export default Dashboard
