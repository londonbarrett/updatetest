import {
  getUserScores,
  saveAuthenticatedGame,
} from "@common/actions/analytics"
import { DifficultyBadge } from "@components/difficulty-badge"
import LogoSmall from "@common/components/icons/logo-small"
import Link from "@components/link"
import { useGameControls } from "@hooks/use-game-controls"
import useSession from "@hooks/use-session"
import { useAppSelector } from "@store/hooks"
import {
  getGameInfo,
  getGameScore,
  getTotalCharts,
  getTotalTime,
} from "@store/selectors/game-session"
import { Button } from "@ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@ui/carousel"
import {
  calculateTradingMetrics,
  getPerformanceGrade,
} from "@util/analytics"
import { saveGuestGameResults } from "@util/game-persistence"
import { Joystick, RotateCw, Share2 } from "lucide-react"
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { AdvancedSlide } from "./advanced-slide"
import { RiskSlide } from "./risk-slide"
import ShareResults from "./share-results"
import { SummarySlide } from "./summary-slide"
import { TradeAnalysisSlide } from "./trade-analysis-slide"

export const Results = memo(() => {
  const session = useSession()
  const score = useAppSelector(getGameScore)
  const totalTime = useAppSelector(getTotalTime)
  const totalCharts = useAppSelector(getTotalCharts)
  const info = useAppSelector(getGameInfo)
  const { restart } = useGameControls()
  const [showShare, setShowShare] = useState(false)
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const [scoreId, setScoreId] = useState<string>()
  const hasSavedRef = useRef(false)

  const metrics = useMemo(() => {
    return calculateTradingMetrics(score, totalTime / 1000)
  }, [score, totalTime])

  const performanceGrade = useMemo(
    () => getPerformanceGrade(metrics),
    [metrics],
  )
  const finishHandler = useCallback(() => restart(), [restart])

  // Save game results when component mounts (game finished)
  useEffect(() => {
    if (hasSavedRef.current || !info?.id || score.length === 0) {
      return
    }

    const saveResults = async () => {
      try {
        if (session.user?.id && info?.id) {
          // Authenticated user - save directly to database
          await saveAuthenticatedGame(
            session.user.id,
            info.id,
            score,
            Math.floor(totalTime / 1000),
            totalCharts
          )
          // Fetch the most recent score for this game to get the scoreId
          const userScores = await getUserScores(session.user.id)
          const latestScore = userScores.find(
            (s) => s.chartSetId === info.id && s.status === "completed"
          )
          if (latestScore) {
            setScoreId(latestScore.id)
          }
        } else {
          // Guest user - save to localStorage
          saveGuestGameResults(score, totalTime / 1000, totalCharts, info)
        }
        hasSavedRef.current = true
      } catch (error) {
        console.error("Failed to save game results:", error)
      }
    }

    saveResults()
  }, [session, info, score, totalTime, totalCharts])

  useEffect(() => {
    if (!api) return

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  // Levels: Rookie, Normal, Seasoned, Advanced, Expert

  return (
    <div className="flex flex-col items-center justify-center m-4 h-screen">
      <div className="flex flex-col gap-4 xs:gap-8 max-w-xl w-full">
        <div className="flex justify-center mb-2">
          <LogoSmall size={50} />
        </div>

        <div className="flex items-center justify-between gap-2 text-white">
          <h1 className="text-xl xs:text-2xl font-bold text-foreground">
            {info?.title}
          </h1>
          <DifficultyBadge
            value={info?.difficulty || "EASY"}
            variant="outline"
          />
        </div>

        <Carousel
          className="w-full"
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent>
            <CarouselItem>
              <SummarySlide metrics={metrics} />
            </CarouselItem>

            <CarouselItem>
              <RiskSlide metrics={metrics} />
            </CarouselItem>

            <CarouselItem>
              <TradeAnalysisSlide metrics={metrics} />
            </CarouselItem>

            <CarouselItem>
              <AdvancedSlide metrics={metrics} />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>

        {/* Navigation Dots */}
        <div className="flex justify-center sm:my-2 space-x-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`w-2 h-2 rounded-full transition-colors ${index === current - 1
                ? "bg-primary"
                : "bg-muted hover:bg-muted-foreground/50"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:justify-center gap-4 w-full">
          <Button onClick={() => setShowShare(true)}>
            <Share2 />
            Share Results
          </Button>
          <div className="flex gap-4">
            <Link
              className="flex-1"
              href={`/games`}
              icon={<Joystick />}
              variant="secondary"
            >
              More Games
            </Link>
            <Button
              className="flex-1"
              onClick={finishHandler}
              variant="secondary"
            >
              <RotateCw />
              Play Again
            </Button>
          </div>
        </div>

        {/* Share Modal */}
        {showShare && (
          <ShareResults
            metrics={metrics}
            gameTitle={info?.title || "Trading Game"}
            difficulty={info?.difficulty || "EASY"}
            performanceGrade={performanceGrade}
            scoreId={scoreId}
            gameId={info?.id}
            onClose={() => setShowShare(false)}
          />
        )}
      </div>
    </div>
  )
})

Results.displayName = "game.components.Results"
