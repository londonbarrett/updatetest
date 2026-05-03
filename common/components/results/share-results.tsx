import { useAppSelector } from "@store/hooks"
import { getCurrencyFormatter } from "@store/selectors/game-session"
import { ChartSetDifficulty, TradingMetrics } from "@types"
import { Button } from "@ui/button"
import { Card } from "@ui/card"
import {
  createShareData,
  downloadImage,
  openPlatformShare,
  shareToSocialMediaWithCDN,
  type ShareOptions,
} from "@util/share"
import { Download, Facebook, Linkedin, Loader2, Twitter } from "lucide-react"
import { memo, useState } from "react"

export type ShareResultsProps = {
  metrics: TradingMetrics
  gameTitle: string
  difficulty: ChartSetDifficulty
  performanceGrade: string
  scoreId?: string
  gameId?: string
  onClose: () => void
}

const ShareResults = memo(
  ({
    metrics,
    gameTitle,
    difficulty,
    performanceGrade,
    scoreId = "b0f593ef-b471-4ebb-89c0-ae1b65de1d64",
    gameId,
    onClose,
  }: ShareResultsProps) => {
    const formatCurrency = useAppSelector(getCurrencyFormatter)
    const [isSharing, setIsSharing] = useState(false)

    // Build OG image URL if scoreId is available
    const imageUrl =
      (() => {
        const isStorybook =
          typeof window !== "undefined" &&
          (window.location.hostname === "localhost" ||
            window.location.port === "6006" ||
            window.location.href.includes("storybook"))

        const baseUrl =
          typeof window !== "undefined"
            ? isStorybook
              ? "http://localhost:3000"
              : window.location.origin
            : "http://localhost:3000"

        return `${baseUrl}/games/score/${scoreId}/opengraph-image`
      })()

    const shareOptions: ShareOptions = {
      gameTitle,
      performanceGrade,
      metrics: {
        totalScore: metrics.totalScore,
        winRate: metrics.winRate,
        totalTrades: metrics.totalTrades,
        totalTime: metrics.totalTime,
      },
      formatCurrency,
      gameId,
      scoreId,
    }

    const generateAndShare = async (platform: "twitter" | "facebook" | "linkedin") => {
      setIsSharing(true)

      try {
        if (imageUrl) {
          // Use server-generated OG image
          const response = await fetch(imageUrl)
          if (!response.ok) {
            throw new Error("Failed to fetch image")
          }

          const imageBlob = await response.blob()
          const shareData = createShareData(shareOptions, imageBlob)
          await shareToSocialMediaWithCDN(platform, shareData, imageBlob)
        } else {
          // Fallback: share without image (guest user or score not saved yet)
          const shareData = createShareData(shareOptions)
          openPlatformShare(platform, shareData)
        }
      } catch (error) {
        // Fallback to platform-specific URLs without image
        try {
          const shareData = createShareData(shareOptions)
          openPlatformShare(platform, shareData)
        } catch (fallbackError) {
          alert("Failed to share. Please try again.")
        }
      } finally {
        setIsSharing(false)
      }
    }

    const handleDownload = async () => {
      if (!imageUrl) {
        alert("Score not saved yet. Please wait a moment and try again.")
        return
      }

      try {
        // Fetch image from OG route
        const response = await fetch(imageUrl)
        if (!response.ok) {
          throw new Error("Failed to fetch image")
        }

        const imageBlob = await response.blob()
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, "-")
        const filename = `gamesoftrades-results-${gameTitle.replace(/\s+/g, "-")}-${timestamp}.png`

        downloadImage(imageBlob, filename)
      } catch (error) {
        console.error("Failed to download results:", error)
        alert(`Failed to download image: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    }

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="max-w-md w-full p-6 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Share Your Results</h2>
            <p className="text-muted-foreground">
              Share your trading performance with friends and social
              media
            </p>
          </div>

          {/* Server-generated OG Image Preview */}
          <div className="rounded-lg border border-primary/20 overflow-hidden">
            <img
              src={imageUrl}
              alt="Shareable game results"
              className="w-full h-auto"
            />
          </div>

          {/* Share Buttons */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => generateAndShare("twitter")}
                disabled={isSharing}
              >
                {isSharing ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Twitter className="w-4 h-4 mr-2" />
                )}
                Twitter
              </Button>
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => generateAndShare("facebook")}
                disabled={isSharing}
              >
                {isSharing ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Facebook className="w-4 h-4 mr-2" />
                )}
                Facebook
              </Button>
              <Button
                variant="outline"
                className="flex-1 cursor-pointer"
                onClick={() => generateAndShare("linkedin")}
                disabled={isSharing}
              >
                {isSharing ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Linkedin className="w-4 h-4 mr-2" />
                )}
                LinkedIn
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full cursor-pointer"
              onClick={handleDownload}
              disabled={!imageUrl}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Image
            </Button>
          </div>

          {/* Close Button */}
          <Button
            onClick={onClose}
            className="w-full cursor-pointer"
          >
            Close
          </Button>
        </Card>
      </div>
    )
  },
)

ShareResults.displayName = "common.components.results.share-results"

export default ShareResults
